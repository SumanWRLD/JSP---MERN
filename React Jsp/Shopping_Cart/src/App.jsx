import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Component/Layout";
import Home from "./Pages/Home";
import Detail from "./Pages/Detail";

function App() {
  return (
    <>
      <BrowserRouter>
       <Routes>
        <Route path="/" element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="/:slug" element={<Detail/>}/>
        </Route>
       </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;