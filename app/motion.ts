export const timing = { control: 180, switch: 360, reveal: 520, stagger: 60 };
export const easing = [0.22, 1, 0.36, 1] as const;

export const motionTokens = {
  "--control-time": timing.control + "ms",
  "--switch-time": timing.switch + "ms",
  "--reveal-time": timing.reveal + "ms",
  "--stagger-time": timing.stagger + "ms",
  "--ease-out": "cubic-bezier(" + easing.join(",") + ")",
};