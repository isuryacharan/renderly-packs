// One step of a separable blur on the quarter-size "glow" target; four run in turn (across,
// down, across, down), each reading what the previous one wrote.
void main() {
  o_color = rl_blur9(t_glow, v_uv, vec2(u_dx, u_dy) * 2.5 / u_targetSize);
}
