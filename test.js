// lat 49.1913
// lon -122.8491

// const rsp = await fetch("https://api.openweathermap.org/data/2.5/forecast?lat=49.1913&lon=-122.8491&appid=e5984b98a00b082cbc29744bba5dc1cd");
// const data = await rsp.json();

// const days = {};
// data.list.map((wi, idx) => {
//     const dateStr = wi.dt_txt.substring(0, wi.dt_txt.indexOf(" "));
   
//     if (!Object.keys(days).includes(dateStr))
//         days[dateStr] = wi
// });

// for (const d of Object.values(days))
//     console.log(d.dt_txt);


const dt = 1775520000;
console.log(new Date(dt * 1000));