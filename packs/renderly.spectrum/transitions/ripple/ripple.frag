// A circle grows from p_center until it covers the farthest corner; inside it is the incoming
// clip. Around its edge a band of waves bends both pictures outwards and back, strongest halfway
// through and gone at the ends (sin of π × progress). Distances are in units of the frame's
// height, so the ring stays round on any shape of frame. The ends are exact.
//   u_amp   how far the waves bend the picture; u_soft the edge's half width

void main() {
  float p = u_progress;
  if (p <= 0.0) { o_color = texture(u_from, v_uv); return; }
  if (p >= 1.0) { o_color = texture(u_to, v_uv); return; }

  vec2 aspect = vec2(rl_aspect(), 1.0);
  vec2 d = (v_uv - p_center) * aspect;
  float r = length(d);

  // The farthest corner, so the ring has crossed the whole frame at the end.
  vec2 c = p_center * aspect;
  float reach = max(max(length(c), length(c - vec2(aspect.x, 0.0))),
                    max(length(c - vec2(0.0, 1.0)), length(c - aspect)));
  float front = mix(-u_soft, reach + u_soft, p);

  float x = r - front;
  float envelope = exp(-x * x / (0.004 + u_soft * u_soft)) * sin(rl_PI * p);
  float wave = sin(x * p_frequency * 25.0) * envelope * u_amp;
  vec2 dir = r > 1e-5 ? d / r : vec2(0.0);
  vec2 uv = v_uv + dir * wave / aspect;

  float w = 1.0 - smoothstep(front - u_soft, front + u_soft, r);
  o_color = mix(texture(u_from, uv), texture(u_to, uv), w);
}
