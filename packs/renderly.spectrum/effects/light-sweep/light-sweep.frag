// A band of light crossing the frame along p_angle. The band's place, u_pos, is worked out once
// per frame in effect.json: each cycle of "Repeat every" seconds it runs from beyond one edge to
// beyond the other in at most 1.2 s, then waits. It brightens only where the clip is (its alpha).
//   u_pos    the band's centre, -1 to 1 across the frame (beyond for the run-in and run-out)
//   u_width  the band's half width on the same scale; u_gain the intensity

void main() {
  vec4 src = texture(u_source, v_uv);
  vec2 dir = vec2(cos(p_angle), -sin(p_angle));
  vec2 p = (v_uv - 0.5) * vec2(rl_aspect(), 1.0);
  float extent = 0.5 * (abs(dir.x) * rl_aspect() + abs(dir.y));
  float x = (dot(p, dir) / extent - u_pos) / u_width;

  // A soft body with a brighter, narrow core.
  float beam = 0.75 * exp(-2.0 * x * x) + 0.45 * exp(-40.0 * x * x);
  vec3 light = p_color.rgb * clamp(beam * u_gain, 0.0, 1.0);

  vec4 s = rl_unpremultiply(src);
  vec3 rgb = 1.0 - (1.0 - s.rgb) * (1.0 - light);
  o_color = rl_premultiply(vec4(rgb, s.a));
}
