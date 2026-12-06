// Last pass: the blurred highlights, tinted, laid over the picture with a screen blend.
// Halation takes the colour of the film's red layer whatever the light's colour, so the glow is
// the highlights' brightness times p_color, plus a little of their own colour at the core.
//   t_glow   the blurred highlights (premultiplied)
//   u_gain   intensity, shaped in effect.json. The glow rolls off as 1 - exp(-x), so small lights
//            (averaged down by the blur) still glow while large bright areas do not blow out.
void main() {
  vec4 src = texture(u_source, v_uv);
  vec4 g = texture(t_glow, v_uv);
  vec3 halo = 1.0 - exp(-(p_color.rgb * rl_luma(g.rgb) + g.rgb * 0.15) * u_gain);

  // Screen over the clip; past the clip's edge the glow lies on transparency, so it can spill.
  vec4 s = rl_unpremultiply(src);
  vec3 inside = 1.0 - (1.0 - s.rgb) * (1.0 - halo);
  float a = src.a + (1.0 - src.a) * (1.0 - exp(-g.a * u_gain));
  vec3 rgb = inside * src.a + halo * (1.0 - src.a);
  o_color = vec4(min(rgb, vec3(a)), a);
}
