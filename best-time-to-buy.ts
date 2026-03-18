class Solution {
  stockBuySell(arr: number[], n: number): number {
    let flag: boolean = false;
    let idxLow: number = 0;

    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > arr[i - 1]) {
        flag = true;
        idxLow = i - 1;
        break;
      }
    }

    let low = arr[idxLow];
    let high = arr[idxLow + 1];

    if (flag) {
      for (let i = idxLow; i < arr.length; i++) {
        if (arr[i] > high) {
          high = arr[i];
        } else if (arr[i] < low) {
          low = arr[i];
        }
      }

      return high - low;
    }

    return 0;
  }
}
