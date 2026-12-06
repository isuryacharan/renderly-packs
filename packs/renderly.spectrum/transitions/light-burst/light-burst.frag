// The clips cross over in the middle third while a bloom of their own highlights and a wash of
// p_color rise and fall (u_flash: 0 at both ends, 1 halfway). The ends are exact.
//   t_glow   the blurred crossing picture; u_gain the intensity

void main() {
  float p = u_progress;
  if (p <= 0.0) { o_color = texture(u_from, v_uv); return; }
  if (p >= 1.0) { o_color = texture(u_to, v_uv); return; }

  vec4 base = mix(texture(u_from, v_uv), texture(u_to, v_uv), smoothstep(0.3, 0.7, p));
  float f = u_flash * u_gain;
  vec3 bloom = texture(t_glow, v_uv).rgb * 1.6 * f;
  vec3 wash = p_color.rgb * base.a * 0.55 * f;
  vec3 rgb = base.rgb + bloom + wash - base.rgb * (bloom + wash);
  o_color = vec4(min(rgb, vec3(base.a)), base.a);
}
