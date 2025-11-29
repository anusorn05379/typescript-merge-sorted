import { merge } from './merge';

describe('merge function', () => {
  
  describe('basic cases', () => {
    it('should merge three arrays correctly', () => {
      const col1 = [9, 5, 3];      // sorted max to min
      const col2 = [1, 4, 7];      // sorted min to max
      const col3 = [2, 6, 8];      // sorted min to max

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    it('should handle arrays with duplicate values', () => {
      const col1 = [5, 3, 3];
      const col2 = [1, 3, 5];
      const col3 = [2, 3, 4];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 2, 3, 3, 3, 3, 4, 5, 5]);
    });

    it('should handle negative numbers', () => {
      const col1 = [5, 0, -3];
      const col2 = [-10, -2, 1];
      const col3 = [-5, 2, 10];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([-10, -5, -3, -2, 0, 1, 2, 5, 10]);
    });
  });

  describe('edge cases', () => {
    it('should handle empty arrays', () => {
      const col1: number[] = [];
      const col2: number[] = [];
      const col3: number[] = [];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([]);
    });

    it('should handle when only collection1 has values', () => {
      const col1 = [10, 5, 1];
      const col2: number[] = [];
      const col3: number[] = [];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 5, 10]);
    });

    it('should handle when only collection2 has values', () => {
      const col1: number[] = [];
      const col2 = [1, 5, 10];
      const col3: number[] = [];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 5, 10]);
    });

    it('should handle when only collection3 has values', () => {
      const col1: number[] = [];
      const col2: number[] = [];
      const col3 = [1, 5, 10];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 5, 10]);
    });

    it('should handle single element arrays', () => {
      const col1 = [5];
      const col2 = [3];
      const col3 = [7];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([3, 5, 7]);
    });
  });

  describe('different size arrays', () => {
    it('should handle arrays of different lengths', () => {
      const col1 = [100, 50];
      const col2 = [1, 2, 3, 4, 5];
      const col3 = [10];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([1, 2, 3, 4, 5, 10, 50, 100]);
    });

    it('should handle large arrays', () => {
      const col1 = [1000, 500, 100, 50, 10];
      const col2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const col3 = [11, 51, 101, 501, 1001];

      const result = merge(col1, col2, col3);

      expect(result).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 
        11, 50, 51, 100, 101, 500, 501, 1000, 1001
      ]);
    });
  });

  describe('verify no built-in sort used', () => {
    it('should return sorted result without using Array.sort', () => {
      // spy on Array.prototype.sort
      const sortSpy = jest.spyOn(Array.prototype, 'sort');

      const col1 = [9, 5, 3];
      const col2 = [1, 4, 7];
      const col3 = [2, 6, 8];

      merge(col1, col2, col3);

      expect(sortSpy).not.toHaveBeenCalled();
      sortSpy.mockRestore();
    });
  });
});
