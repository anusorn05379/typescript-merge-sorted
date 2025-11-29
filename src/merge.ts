// Helper: reverse array (desc -> asc)
function reverseToAscending(arr: number[]): number[] {
  const result: number[] = [];
  
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  
  return result;
}

// Helper: merge 2 sorted arrays (both asc)
function mergeTwoArrays(first: number[], second: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < first.length && j < second.length) {
    if (first[i] <= second[j]) {
      result.push(first[i]);
      i++;
    } else {
      result.push(second[j]);
      j++;
    }
  }

  // append remaining
  while (i < first.length) {
    result.push(first[i]);
    i++;
  }

  while (j < second.length) {
    result.push(second[j]);
    j++;
  }

  return result;
}

/**
 * Merge 3 sorted arrays into 1 sorted array (ascending)
 * @param collection1 sorted descending (max to min)
 * @param collection2 sorted ascending (min to max)
 * @param collection3 sorted ascending (min to max)
 * @returns merged array sorted ascending
 */
export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[]
): number[] {
  // convert collection1 to ascending first
  const col1Asc = reverseToAscending(collection1);

  // merge step by step
  const merged = mergeTwoArrays(col1Asc, collection2);
  const result = mergeTwoArrays(merged, collection3);

  return result;
}
