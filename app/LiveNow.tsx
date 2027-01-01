'use client';
import {useEffect,useState} from 'react';

type Weather={temp:number;wind:number;humidity:number;code:number;place:string};
const sky=(c:number)=>c===0?'Clear':c<=3?'Cloudy':c<=48?'Fog':c<=67?'Rain':c<=77?'Snow':c<=82?'Showers':'Thunderstorm';

/** Real Bangladesh time, and real weather from Open-Meteo (free for non-commercial use). */
export default function LiveNow({place,lat,lon}:{place:string;lat:number;lon:number}){
  const [now,setNow]=useState<Date|null>(null);
  const [weather,setWeather]=useState<Weather|null>(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{setNow(new Date());const t=setInterval(()=>setNow(new Date()),1000);return ()=>clearInterval(t);},[]);
  useEffect(()=>{
    const stop=new AbortController();
    const load=async()=>{
      try{
        const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,{signal:stop.signal});
        if(!res.ok) throw new Error(String(res.status));
        const c=(await res.json()).current;
        setWeather({temp:c.temperature_2m,wind:c.wind_speed_10m,humidity:c.relative_humidity_2m,code:c.weather_code,place});
        setFailed(false);
      }catch{if(!stop.signal.aborted) setFailed(true);}
    };
    load();const t=setInterval(load,600000);
    return ()=>{stop.abort();clearInterval(t);};
  },[place,lat,lon]);
  const current=weather?.place===place?weather:null;
  return <section className="livenow">
    <div><small>BANGLADESH TIME</small><b>{now?now.toLocaleTimeString('en-US',{timeZone:'Asia/Dhaka'}):'--:--:--'}</b></div>
    <div><small>{place.toUpperCase()}</small><b>{current?`${Math.round(current.temp)}°C ${sky(current.code)}`:failed?'Weather unavailable':'Loading…'}</b></div>
    {current&&<div><small>AIR</small><b>{current.humidity}% · {Math.round(current.wind)} km/h</b></div>}
    <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather: Open-Meteo</a>
  </section>;
}
