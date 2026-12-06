// Each pixel's angle about the centre is folded into one wedge (u_wedge wide), mirrored within
// it so neighbouring segments meet without a seam, and the picture is read along that angle at
// the same distance. Turning the fold (u_turn) turns the whole pattern.
//   p_center   the pattern's centre; p_scale the zoom
//   u_turn     the pattern's angle now, in radians (rotation plus speed × time)

void main() {
  vec2 aspect = vec2(rl_aspect(), 1.0);
  vec2 p = (v_uv - p_center) * aspect;
  float r = length(p) / p_scale;
  float a = mod(atan(p.y, p.x) + u_turn, u_wedge);
  a = min(a, u_wedge - a);

  vec2 q = p_center + vec2(cos(a), sin(a)) * r / aspect;
  // Past the frame's edge, read the picture mirrored rather than stretching its border.
  q = 1.0 - abs(1.0 - mod(q, 2.0));
  o_color = texture(u_source, q);
}
