const insertArrayAt = (arr1, arr2, position) => {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Lỗi: Tham số đầu tiên và thứ hai phải là mảng.";
  }

  if (typeof position !== "number" || position < 0 || position > arr1.length) {
    return "Lỗi: Vị trí chèn không hợp lệ.";
  }

  const result = [
    ...arr1.slice(0, position),
    ...arr2,
    ...arr1.slice(position)
  ];

  return result;
};
