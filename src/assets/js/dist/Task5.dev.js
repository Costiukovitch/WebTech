"use strict";

function longestCommonSuffix(strs) {
  if (strs.length === 0) return "";
  var suffix = strs[0];

  for (var i = 1; i < strs.length; i++) {
    while (strs[i].endsWith(suffix) === false) {
      suffix = suffix.substring(1);
      if (suffix === "") return "";
    }
  }

  return suffix;
}

console.log(longestCommonSuffix(["цветок", "поток", "хлопок"])); // ок

console.log(longestCommonPrefix(["собака", "гоночная машина", "машина"])); // ""