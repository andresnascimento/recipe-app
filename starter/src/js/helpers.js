// this file contains functions that will be reused across the project
import { TIME_OUT_SEC } from './config';

const timeout = function (s) {
  // returns a promise that will be rejected after an amount of time
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

export const AJAX = async function (url, uploadData = undefined) {
  try {
    const fetchPro = uploadData
      ? fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(uploadData),
        })
      : fetch(url);

    // the Promise.race will create a 'competition' between the two function, whoever returns first will win
    // and become the value to the variable
    const res = await Promise.race([fetchPro, timeout(TIME_OUT_SEC)]);
    const data = await res.json();
    // uses the API error response to display a more meaningful error message
    if (!res.ok) throw new Error(`${data.message} (${res.status})`);

    return data;
  } catch (err) {
    // the promise will be rejected and the error will be handled by the module.js
    throw err;
  }
};

// export const getJSON = async function (url) {
//   try {
//     // the Promise.race will create a 'competition' between the two function, whoever returns first will win
//     // and become the value to the variable
//     const res = await Promise.race([fetch(url), timeout(TIME_OUT_SEC)]);
//     const data = await res.json();
//     // uses the API error response to display a more meaningful error message
//     if (!res.ok) throw new Error(`${data.message} (${res.status})`);

//     return data;
//   } catch (err) {
//     // the promise will be rejected and the error will be handled by the module.js
//     throw err;
//   }
// };

// export const sendJSON = async function (url, uploadData) {
//   try {
//     const fetchPro = fetch(url, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(uploadData),
//     });

//     const res = await Promise.race([fetch(url), timeout(TIME_OUT_SEC)]);
//     const data = await res.json();

//     if (!res.ok) throw new Error(`${data.message} (${res.status})`);

//     return data;
//   } catch (err) {
//     throw err;
//   }
// };
