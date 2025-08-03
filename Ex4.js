const checkParity = (a) => {
  if (typeof a !== 'number' || isNaN(a)) {
    return `${a} không phải là số`;
  }

  return a % 2 === 0
    ? `${a} là số chẵn`
    : `${a} là số lẻ`;
};


console.log(checkParity("hello")); 
console.log(checkParity(10));      
console.log(checkParity(7));       
