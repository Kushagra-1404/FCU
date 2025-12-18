import React, { useState } from "react";
import "./OldInquiryPage.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OldInquiryPage = () => {
  //input fields
  const [consumerId, setConsumerId] = useState("");
  const [applicationId, setApplicationId] = useState("");

  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false); // state for spinner

  // const mockData = [
  //   { applicationId: "AAJPV2075P", customerId: "AAJPV2075P" },
  //   { applicationId: "AATPJ5122D", customerId: "AATPJ5122D" },
  //   { applicationId: "AATPJ5122D", customerId: "AATPJ5122D" },
  //   { applicationId: "AATPJ5122D", customerId: "AATPJ5122D" },
  //   { applicationId: "AAJPV2075P", customerId: "AAJPV2075P" },
  // ];


  const handleSubmit = async (e) => {
    e.preventDefault();
    setSearched(true);
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/getReportFromApplicationId?applicationId=${applicationId}&consumerId=${consumerId}`, {
        method: "GET",
        headers: {
          // 'authorization': 'PmONzOGA24XLxALvN8n02366rfiFewuWUrBY1dGYcO7kBv0hgyuryh04OImhDoKC',
          'authorization': '1234',
          // 'FTWL-MOCK': 'TRUE',
        },
      });
       if (!response.ok) {
        throw new Error("Failed to fetch data from server");
      }
      const htmlContent = await response.text();
      // console.log(htmlContent);
      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      window.open(url, "_blank");

      // const data = await response.json();
      // setResults(data);

      /////////////for dummy data
      // const filtered = mockData.filter(
      //   (row) =>
      //     row.customerId.toLowerCase() === consumerId.toLowerCase() &&
      //     row.applicationId.toLowerCase() === applicationId.toLowerCase()
      // );
      // setResults(filtered);
      ///////////

    } catch (error) {
      console.error("Error fetching results:", error);
      setResults([]);
      toast.error(error.message);
    } finally {
      setLoading(false); //stop loading
    }
  };

  return (
    <div className="old-inquiry-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="old-inquiry-title">Old Inquiry</h2>

      <form className="old-inquiry-form" onSubmit={handleSubmit}>
        <label>Application ID:</label>
        <input
          type="text"
          value={applicationId}
          onChange={(e) => setApplicationId(e.target.value)}
          placeholder="Enter Application ID"
          required
        />

        <label>Consumer ID:</label>
        <input
          type="text"
          value={consumerId}
          onChange={(e) => setConsumerId(e.target.value)}
          placeholder="Enter Consumer ID"
          required
        />
        <button className="search-button" type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/*loading spinner */}
      {loading && <div className="spinner"></div>}
      {!loading && searched &&
        (results.length > 0 ? (
          <table className="result-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Application ID</th>
                <th>Customer ID</th>
                <th>HTML Report</th>
              </tr>
            </thead>
            <tbody>
              {results.map((row, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{row.applicationId}</td>
                  <td>{row.customerId}</td>
                  <td>
                    {/* <a href="" target="_blank" rel="noopener noreferrer"> */}
                      <button className="report-button">📄</button>
                    {/* </a> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          searched && <p className="no-results">No matching records found.</p>
        ))}
    </div>
  );
};

export default OldInquiryPage;
