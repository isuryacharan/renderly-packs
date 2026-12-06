// Pass 1: the picture at a quarter of the size, its dark parts pulled down so the haze comes
// mostly from the highlights while every part of the picture still adds a little.
void main() {
  vec4 s = rl_box4(u_source, v_uv, 1.0 / u_resolution);
  vec4 c = rl_unpremultiply(s);
  float l = rl_luma(c.rgb);
  o_color = rl_premultiply(vec4(c.rgb * (0.35 + 0.65 * l), c.a));
}
