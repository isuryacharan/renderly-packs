// Each colour channel crosses from the outgoing clip to the incoming one on its own schedule,
// red first and blue last (u_stagger apart), while red and blue slide in opposite directions
// along p_angle by an amount that rises and falls back to nothing (sin of π × progress).
// At progress 0 the result is exactly the outgoing clip and at 1 exactly the incoming one.

void main() {
  float p = u_progress;
  if (p <= 0.0) { o_color = texture(u_from, v_uv); return; }
  if (p >= 1.0) { o_color = texture(u_to, v_uv); return; }

  vec2 dir = vec2(cos(p_angle), -sin(p_angle)) * vec2(1.0 / rl_aspect(), 1.0);
  vec2 off = dir * sin(rl_PI * p) * u_shift;

  // When each channel changes over: red from 0, green from u_stagger/2, blue from u_stagger.
  vec3 start = vec3(0.0, 0.5, 1.0) * u_stagger;
  vec3 w = clamp((vec3(p) - start) / (1.0 - u_stagger), 0.0, 1.0);
  w = w * w * (3.0 - 2.0 * w);

  vec4 fr = texture(u_from, v_uv + off), fg = texture(u_from, v_uv), fb = texture(u_from, v_uv - off);
  vec4 tr = texture(u_to, v_uv - off), tg = texture(u_to, v_uv), tb = texture(u_to, v_uv + off);
  vec3 rgb = vec3(mix(fr.r, tr.r, w.r), mix(fg.g, tg.g, w.g), mix(fb.b, tb.b, w.b));
  float a = mix(fg.a, tg.a, w.g);
  o_color = vec4(min(rgb, vec3(a)), a);
}
