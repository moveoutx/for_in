import {orderByProps} from "../order.js";

describe('orderByProps function', () => {
  const testObj = {
    name: 'мечник',
    health: 10,
    level: 2,
    attack: 80,
    defence: 40
  };

  test('should sort properties according to specified order', () => {
    const result = orderByProps(testObj, ['name', 'level']);
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 }
    ]);
  });

  test('should handle empty order array', () => {
    const result = orderByProps(testObj, []);
    expect(result).toEqual([
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' }
    ]);
  });

  test('should handle order array with non-existent keys', () => {
    const result = orderByProps(testObj, ['nonexistent', 'name']);
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'level', value: 2 }
    ]);
  });

  test('should work with empty object', () => {
    const result = orderByProps({}, ['name', 'level']);
    expect(result).toEqual([]);
  });
});
