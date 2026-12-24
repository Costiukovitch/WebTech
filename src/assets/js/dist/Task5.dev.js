"use strict";

function longestCommonPrefix(strs) {
  if (strs.length === 0) return "";
  var prefix = strs[0];

  for (var i = 1; i < strs.length; i++) {
    while (strs[i].endsWith(prefix) === false) {
      prefix = prefix.substring(1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

console.log(longestCommonPrefix(["цветок", "поток", "хлопок"])); // ок

console.log(longestCommonPrefix(["собака", "гоночная машина", "машина"])); // ""