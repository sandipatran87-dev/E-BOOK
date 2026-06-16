

import React, { useState, useEffect } from "react";
import axios from "axios";


export default  function App() {
  
const [data, setData] = useState([])
 const [search, setSearch] = useState("");


 const api = () => {
    axios
      .get("https://codingshika.com/MYAPP/API/ebook.php?nm=")
      .then((res) => {
          setData(res.data.posts.post)
       console.log(res.data);
      })
     
  };

  useEffect(() => {
    api();
  }, []);

  const filteredBooks = data.filter((data) =>
    data.NAME.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      

      {/* Hero Header */}
<div
  className="text-center py-5 mb-4 text-white rounded-4 shadow"
  style={{
    background: "linear-gradient(135deg,#1d2671,#c33764)"
  }}
>
  <h1 className="fw-bold display-5 mb-2">
    📘 Programming E-Book Library
  </h1>
  <p className="mb-0">Explore • Learn • Grow</p>
</div>

<div className="container my-4">

  {/* Search Box */}
  <div className="row mb-5">
    <div className="col-md-5 mx-auto">
      <input
        type="text"
        className="form-control shadow-lg rounded-pill px-4 py-2"
        placeholder="🔍 Search your favorite book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  </div>

  {/* Cards */}
  <div className="row g-4">

    {filteredBooks.map((data) => (
      <div className="col-md-4" key={data.ID}>

        <div
          className="card h-100 border-0 rounded-4 shadow-lg text-center"
          style={{
            transition: "all 0.3s ease",
            cursor: "pointer"
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-8px) scale(1.03)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "none")
          }
        >

          <img
            src={data.IMG}
            alt={data.NAME}
            className="p-3"
            style={{
              height: "200px",
              objectFit: "contain"
            }}
          />

          <div className="card-body">
            <h5 className="fw-semibold">{data.NAME}</h5>
          </div>

          <div className="mb-4">
            <a
              href={data.URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success rounded-pill px-4 shadow"
            >
              📖 Read PDF
            </a>
          </div>

        </div>

      </div>
    ))}

    {filteredBooks.length === 0 && (
      <p className="text-center text-muted fs-5">
        ❌ No books found
      </p>
    )}

  </div>
</div>

      
    </>
  )}

  