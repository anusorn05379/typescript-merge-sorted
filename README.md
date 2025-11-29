# Merge Sorted Arrays

โปรเจค TypeScript สำหรับ merge 3 arrays ที่ sorted แล้วให้เป็น array เดียวที่เรียงจากน้อยไปมาก

## ข้อกำหนด

- `collection_1` - เรียงจากมากไปน้อย (max to min)
- `collection_2` - เรียงจากน้อยไปมาก (min to max)
- `collection_3` - เรียงจากน้อยไปมาก (min to max)
- **ไม่ใช้ built-in sort function**

## วิธี Setup

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. Build โปรเจค

```bash
npm run build
```

### 3. รัน Unit Tests

```bash
npm test
```

### 4. รัน Tests แบบ Watch Mode

```bash
npm run test:watch
```

### 5. รัน Tests พร้อม Coverage Report

```bash
npm run test:coverage
```

## วิธีใช้งาน

```typescript
import { merge } from './src/merge';

const collection1 = [9, 5, 3];    // sorted max to min
const collection2 = [1, 4, 7];    // sorted min to max  
const collection3 = [2, 6, 8];    // sorted min to max

const result = merge(collection1, collection2, collection3);
console.log(result); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

## Algorithm

ใช้ **Two-Pointer Merge** technique:

1. Reverse `collection_1` จากมากไปน้อย → น้อยไปมาก
2. Merge สอง sorted arrays โดยเปรียบเทียบ pointer ทีละตัว
3. Merge ผลลัพธ์กับ array ที่สาม

**Time Complexity:** O(n) โดย n = จำนวนสมาชิกทั้งหมด  
**Space Complexity:** O(n) สำหรับเก็บผลลัพธ์

## โครงสร้างโปรเจค

```
typescript-merge-sorted/
├── src/
│   ├── merge.ts        # main function
│   ├── merge.test.ts   # unit tests
│   └── index.ts        # export
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```
