
export function orderByProps(obj, order) {
  const result = [];
  const processedKeys = new Set();

  for (const key of order) {
    // eslint-disable-next-line no-prototype-builtins
    if (obj.hasOwnProperty(key)) {
      result.push({ key, value: obj[key] });
      processedKeys.add(key);
    }
  }

  const remainingKeys = [];
  for (const key in obj) {
    if (!processedKeys.has(key)) {
      remainingKeys.push(key);
    }
  }

  remainingKeys.sort();
  for (const key of remainingKeys) {
    result.push({ key, value: obj[key] });
  }

  return result;
}

const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
const sortedProps = orderByProps(obj, ["name", "level"]);
console.log(sortedProps);
