// Dispersion: twelve copies of the picture, each scaled about the centre by a slightly different
// amount and each standing for one band of the spectrum, red to violet. A pixel's red comes from
// the red bands, its green from the green ones and so on, so edges far from the centre fan out
// into a rainbow while the centre stays sharp.
//   p_center   the point the spectrum fans out from (texture coordinates)
//   u_disp     how far apart the outermost bands are, as a share of the distance to the centre

const int BANDS = 12;

// How much of red, green and blue a band at t (0 red, 1 violet) carries: three overlapping
// ramps, so every channel is made of several bands and the fringes blend smoothly.
vec3 bandWeight(float t) {
  return max(vec3(0.0), 1.0 - abs(vec3(t) - vec3(0.12, 0.5, 0.88)) * 2.4);
}

void main() {
  vec2 d = v_uv - p_center;
  vec3 sum = vec3(0.0);
  vec3 weight = vec3(0.0);
  float alpha = 0.0;
  for (int i = 0; i < BANDS; i++) {
    float t = (float(i) + 0.5) / float(BANDS);
    vec4 s = texture(u_source, p_center + d * (1.0 + u_disp * (t - 0.5) * 2.0));
    vec3 w = bandWeight(t);
    sum += s.rgb * w;
    weight += w;
    alpha += s.a;
  }
  alpha /= float(BANDS);
  vec3 rgb = sum / weight;
  o_color = vec4(min(rgb, vec3(alpha)), alpha);
}
