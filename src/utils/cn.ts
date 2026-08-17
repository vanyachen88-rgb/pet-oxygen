type ClassValue = string | number | null | undefined | false | ClassValue[];

function flatten(input: ClassValue[], output: string[]): void {
  for (const item of input) {
    if (!item) continue;
    if (Array.isArray(item)) {
      flatten(item, output);
    } else {
      output.push(String(item));
    }
  }
}

/** 簡易 className 合併工具，避免多餘依賴 */
export function cn(...inputs: ClassValue[]): string {
  const output: string[] = [];
  flatten(inputs, output);
  return output.join(" ");
}
