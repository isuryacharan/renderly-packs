// An amplitude-modulated dot screen. The frame is divided into square cells u_cell pixels wide,
// turned by the screen's angle; each cell reads the picture once, at its centre, and draws a dot
// whose area grows with how much ink that colour needs. Edges are smoothed over one pixel.
//   p_mode   0 one ink (darkness), 1 three inks (cyan, magenta, yellow at 15°, 75° and 0°)
//   p_color  the ink; p_secondaryColor the paper; p_intensity how much of the print shows

// Coverage (0 to 1) of the dot under this pixel, on a screen at angle `turn`. `channel` picks
// what sets the dot's size: 0 darkness, 1 to 3 the lack of red, green or blue.
float dotCoverage(float turn, int channel) {
  vec2 cs = vec2(cos(turn), sin(turn));
  mat2 toScreen = mat2(cs.x, -cs.y, cs.y, cs.x);
  vec2 g = toScreen * gl_FragCoord.xy / u_cell;
  vec2 cell = floor(g) + 0.5;
  vec2 centrePx = transpose(toScreen) * (cell * u_cell);
  vec3 c = rl_unpremultiply(texture(u_source, centrePx / u_resolution)).rgb;
  float need = channel == 0 ? 1.0 - rl_luma(c) : 1.0 - c[channel - 1];
  float radius = sqrt(clamp(need, 0.0, 1.0)) * 0.72;
  float edge = 0.75 / u_cell;
  return 1.0 - smoothstep(radius - edge, radius + edge, length(g - cell));
}

void main() {
  vec4 s = rl_unpremultiply(texture(u_source, v_uv));
  vec3 paper = p_secondaryColor.rgb;
  vec3 print;
  if (p_mode == 0) {
    print = mix(paper, p_color.rgb, dotCoverage(p_angle, 0));
  } else {
    float cyan = dotCoverage(p_angle + radians(15.0), 1);
    float magenta = dotCoverage(p_angle + radians(75.0), 2);
    float yellow = dotCoverage(p_angle, 3);
    print = paper * (1.0 - vec3(cyan, magenta, yellow));
  }
  o_color = rl_premultiply(vec4(mix(s.rgb, print, p_intensity), s.a));
}
