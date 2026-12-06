// One step of a separable blur on the quarter-size "glow" target. Six of these run in turn
// (across, down, across, down, across, down), each reading what the previous one wrote.
//   u_dx, u_dy   the direction of this pass (1, 0 or 0, 1), from the pass's own uniforms
//   u_step       how many target texels apart the taps are, from the item's uniforms
void main() {
  o_color = rl_blur9(t_glow, v_uv, vec2(u_dx, u_dy) * u_step / u_targetSize);
}
