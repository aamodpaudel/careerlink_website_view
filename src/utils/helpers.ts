export function isOdd(num: number) {
  return num % 2 !== 0;
}

export const calculateWordCount = (text: string) => {
  return text ? text.split(/\s+/).filter((word) => word !== "").length : 0;
};
