const SHEET_ID = "13ncJsrwzn1P0tYVnRz8-L5ZG5QP9djXhugK33QC8ies";
const BASE_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

// Парсимо "сирий" Google відповідь у чистий масив об'єктів
const parseGoogleResponse = (rawText) => {
  // Google повертає не чистий JSON, а з оберткою /*O_o*/ google.visualization...
  // Вирізаємо тільки JSON частину
  const jsonString = rawText.match(
    /google\.visualization\.Query\.setResponse\(([\s\S]*?)\);/,
  )?.[1];
  if (!jsonString)
    throw new Error("Не вдалося розпарсити відповідь Google Sheets");

  const json = JSON.parse(jsonString);
  const cols = json.table.cols.map((col) => col.label); // ['id', 'name', 'slug', ...]
  const rows = json.table.rows;

  // Перетворюємо рядки у масив об'єктів
  return rows.map((row) => {
    const obj = {};
    cols.forEach((col, i) => {
      obj[col] = row.c[i]?.v ?? null;
    });
    return obj;
  });
};

export const fetchGroups = async () => {
  const response = await fetch(`${BASE_URL}&sheet=groups`);
  const text = await response.text();
  return parseGoogleResponse(text);
};

export const fetchChildren = async () => {
  const response = await fetch(`${BASE_URL}&sheet=children`);
  const text = await response.text();
  return parseGoogleResponse(text);
};
