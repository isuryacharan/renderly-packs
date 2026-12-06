// Pass 1: the parts of the picture brighter than the threshold, at half the size.
// rl_box4 averages the 4×4 source texels around each target texel, so small highlights are kept
// rather than skipped. The result is premultiplied, like every picture the host passes around.
void main() {
  vec4 s = rl_box4(u_source, v_uv, 1.0 / u_resolution);
  vec4 c = rl_unpremultiply(s);
  float m = smoothstep(p_threshold, p_threshold + 0.15, rl_luma(c.rgb));
  o_color = vec4(c.rgb * m, m) * s.a;
}
