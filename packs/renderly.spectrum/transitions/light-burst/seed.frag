// Pass 1: the picture the burst grows from, at a quarter of the size: the two clips crossing over
// (as in the last pass), weighted towards their bright parts so highlights bloom first.
void main() {
  float w = smoothstep(0.3, 0.7, u_progress);
  vec2 texel = 1.0 / u_resolution;
  vec4 s = mix(rl_box4(u_from, v_uv, texel), rl_box4(u_to, v_uv, texel), w);
  vec4 c = rl_unpremultiply(s);
  float l = rl_luma(c.rgb);
  o_color = vec4(c.rgb * (0.3 + l), 1.0) * s.a;
}
