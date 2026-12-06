// Last pass: the haze, tinted, screened over the picture; then the shadows lift towards the tint.
//   t_glow   the blurred picture, highlights weighted up (premultiplied)
//   u_gain   intensity; u_lift how far the blacks rise (both shaped in effect.json)
void main() {
  vec4 src = texture(u_source, v_uv);
  vec4 g = texture(t_glow, v_uv);
  vec3 haze = 1.0 - exp(-g.rgb * p_tint.rgb * u_gain);

  vec4 s = rl_unpremultiply(src);
  vec3 inside = 1.0 - (1.0 - s.rgb) * (1.0 - haze);
  inside = mix(inside, p_tint.rgb, u_lift * (1.0 - rl_luma(inside)));

  float a = src.a + (1.0 - src.a) * (min(1.0, g.a * u_gain * 0.5));
  vec3 rgb = inside * src.a + haze * (1.0 - src.a);
  o_color = vec4(min(rgb, vec3(a)), a);
}
