# ✈️ FlightOnTime – Frontend

Frontend del proyecto **FlightOnTime**, una aplicación web orientada a **operaciones aeronáuticas (OPS)** que permite:

* **Predecir posibles retrasos en vuelos**
* **Monitorear históricamente vuelos consultados**
* **Visualizar información climática** para apoyar la toma de decisiones

El frontend consume un **API REST** que integra un **modelo de Machine Learning** y datos provenientes de una **API meteorológica externa**.

---

## 🧠 Descripción del proyecto

FlightOnTime está diseñado como una herramienta de apoyo operativo, permitiendo:

* Consultar vuelos por aerolínea, origen, destino y fecha/hora
* Obtener una **predicción detallada de puntualidad**
* Acceder a **variables climáticas asociadas al vuelo**
* Visualizar el **historial de vuelos consultados**, organizado por fechas

El backend procesa la información climática obtenida desde una **API meteorológica**, realiza ingeniería de características y ejecuta un **modelo predictivo exportado en formato `.onnx`**.

---

## 🛠️ Tecnologías usadas

### Frontend

* ⚛️ **React**
* 🟦 **TypeScript**
* ⚡ **Vite**
* 🎨 **Tailwind CSS**
* 🔁 **React Router DOM**

---

## 🚀 Instalación y ejecución local

```bash
git clone https://github.com/luvalenciaq/flight-on-time-frontend.git
cd flight-on-time-frontend
npm install
npm run dev
```

Aplicación disponible en:

```
http://localhost:5173
```

---

## 🔌 Conexión con el backend

El frontend consume **dos endpoints principales**:

---

### 🔹 1. Predicción detallada de vuelo

```http
POST /predict/detailed
```

Este endpoint retorna **tanto la predicción como las variables climáticas** utilizadas para el análisis.

**Payload de ejemplo:**

```json
{
  "airline": "AA",
  "origin": "MIA",
  "destination": "JFK",
  "departureDateTime": "2026-01-25T14:30:00"
}
```

**Respuesta simplificada:**

```json
{
  "prediction": "ON_TIME",
  "probability": 0.82,
  "clima": {
    "tempRangeF": 8.0,
    "dewpointRangeF": 5.0,
    "hasPrecip": true,
    "hasSnow": false,
    "highWind": false
  }
}
```

📌 Los datos climáticos son obtenidos por el backend desde una **API meteorológica externa** y luego consumidos por el frontend para su visualización.

---

### 🔹 2. Historial de vuelos consultados

```http
GET /flights
```

Este endpoint retorna el **historial de vuelos previamente analizados**, incluyendo:

* Información del vuelo
* Estado del vuelo PUNTUAL/RETRASADO

En el frontend, estos datos se **organizan y visualizan por fechas de salida del vuelo**.

---

## 🎯 Funcionalidades principales

* ✔️ Predicción detallada de vuelos
* ✔️ Visualización de variables climáticas
* ✔️ Consumo de API meteorológica (vía backend)
* ✔️ Historial de consultas
* ✔️ Organización cronológica por fechas de salida del vuelo

---

## 🧩 Estado del proyecto

🚧 **Proyecto académico / demostrativo**

