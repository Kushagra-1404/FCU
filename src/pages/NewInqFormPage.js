import './NewInqFormPage.css';
import { formatDate } from "../utils/dateFormatter";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import React, { useState } from "react";

export default function NewInqFormPage() {
  const today = new Date().toISOString().split("T")[0]; // yyyy-mm-dd
  //   const today = new Date();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); // state for spinner
  const [formData, setFormData] = useState({
    // productType: "",
    // inquiryStage: "",
    // actionType: "New",
    // bureau: "",
    fName: "",
    middleName: "",
    lName: "",
    dob: "",
    gender: "",
    age: "",
    maritalStatus: "",
    fathersName: "",
    idType: "",
    idValue: "",
    address1Type: "",
    address1Line1: "",
    address1City: "",
    address1Pincode: "",
    address1State: "",
    address2Type: "",
    address2Line1: "",
    address2City: "",
    address2Pincode: "",
    address2State: "",
    phone1Type: "",
    phone1: "",
    email1: "",
    branchState: "",
    branchName: "",
    centerName: "",
    loanType: "",
    loanPurpose: "",
    loanAmount: "",
    entityId: "",
    bankId: "",
    term: "",
  });



  function validateAddress2() {
    let allEmpty = 0;
    let allFilled = 0;
    if (formData.address2Type === "" && formData.address2Line1 === "" && formData.address2City === "" && formData.address2Pincode === "" && formData.address2State === "") {
      allEmpty = 1;
    }
    if (formData.address2Type !== "" && formData.address2Line1 !== "" && formData.address2City !== "" && formData.address2Pincode !== "" && formData.address2State !== "") {
      allFilled = 1;
    }
    if (allEmpty || allFilled) {
      return null; // ✅ valid
    } else {
      return "Please complete all Address 2 fields if you start filling any";
    }
  }

  function getFormattedApplicationDate() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0"); // months are 0-based
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  }


  function generateConsumerId() {
    const now = new Date();

    // Format date & time: ddMMyyyyHHmm
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0"); // months are 0-based
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const dateTimeStr = `${day}${month}${year}${hours}${minutes}${seconds}`;

    // Random 6-digit number
    const randomNum = Math.floor(100000 + Math.random() * 900000);

    return `${dateTimeStr}${randomNum}`;
  }

  function validateID(type, value) {
    const regexMap = {
      PAN: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
      "Voter's ID": /^([A-Z]{3}[0-9]{7}|[A-Z]{2}[0-9]{11}|[A-Z]{2}[0-9]{10})$/,
      "Ration Card ID": /^[A-Z0-9]{9,20}$/,
      "Driving License": /^[A-Z]{2}[0-9]{2}[0-9]{11,13}$/,
      "Passport": /^[A-PR-WYa-pr-wy][0-9]{7}$/
    };

    return regexMap[type]?.test(value) || false;
  }

  const handleIDChange = (e) => {
    // console.log("hi");
    const { name, value } = e.target;
    // console.log(name);console.log(value);
    if (name === "idValue" && !formData.idType) return;
    setFormData({ ...formData, [name]: value });
    // console.log(formData.idValue); console.log(formData.idType);
    if ((name === "idValue" && !validateID(formData.idType, value)) || (name === "idType" && !validateID(value, formData.idValue))) {
      setErrors((error) => ({
        ...error,
        idValue: `Invalid ID format`
      }));
    }
    else {
      setErrors((error) => {
        const { idValue: removed, ...rest } = error;
        return rest;
      });
    }
  }
  const handleChange = (e) => {
    // const appId= generateApplicationId();
    // console.log(appId);
    const { name, value } = e.target;
    if (name === "phone1" || name === "phone2") {
      // Allow only digits (0-9), max 10 characters
      if (/^\d{0,10}$/.test(value)) {
        setFormData({ ...formData, [name]: value });

        // Live error check for phone fields
        if (value.length > 0 && value.length < 10) {
          // console.log("running");
          setErrors((error) => ({
            ...error,
            [name]: "Phone number must be 10 digits"
          }));
        } else {
          setErrors((error) => {
            const { [name]: removed, ...rest } = error;
            console.log(rest);
            return rest;
          });
        }
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  function calculateAge() {
    const today = new Date();
    const dob = new Date(formData.dob);
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    const dayDiff = today.getDate() - dob.getDate();

    // If birthday hasn't occurred yet this year, subtract 1
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  }

  const handleSubmit = async (e) => {
    console.log("Submit clicked");
    e.preventDefault();
    const address2Error = validateAddress2();
    if (address2Error) {
      setErrors((error) => ({
        ...error,
        address2: address2Error
      }));
      toast.error("Please fix the errors before submitting the form.");
      return;
    }
    else {
      setErrors((error) => {
        const { address2: removed, ...rest } = error;
        return rest;
      });
    }
    if (Object.keys(errors).length > 0) {
      // console.log("went");
      toast.error("Please fix the errors before submitting the form.");
      return;
    }
    setLoading(true);
    const age = calculateAge();
    const consumerID = generateConsumerId();
    const applicationDate = getFormattedApplicationDate();
    const applicationID = `FCU${consumerID}`;
    let hunterDocId=formData.idType;
    if(hunterDocId==="PAN") hunterDocId="PAN CARD";
    else if(hunterDocId==="Voter's ID") hunterDocId="VOTERS CARD";
    else if(hunterDocId==="Driving License") hunterDocId="DRIVING LISENCE";
    else if(hunterDocId==="Ration Card ID") hunterDocId="RATION CARD";
    let hunterData = {
      "requestRequestFile": {
        "applicationSegment": {
          "applicationDate": applicationDate,
          "applicationId": applicationID,
          "loanAmount": formData.loanAmount,
          "hunterInputSegment": {
            "sourceId": "66570658",
            "subProductType": "TWL",
            "requestType": "INDV",
            "requestSource": "FTWL"
          }
        },
        "submission": {
          // "productCode": formData.loanType,
          "productCode": "TWL_INDV",
          "term": formData.term,
          "assetVal": 63750,
          "applicants": [
            {
              "applicantType": "MAIN_APPLICANT",
              "consumerId": consumerID,
              "fstNme": formData.fName,
              "lstNme": formData.lName,
              "dob": formData.dob,//"1997-09-13",
              "age": age,
              "Address": [
                {
                  "addTyp": formData.address1Type.toUpperCase(),
                  "add": formData.address1Line1,
                  "cty": formData.address1City,
                  "ste": formData.address1State,
                  "ctry": "INDIA",
                  "pin": formData.address1Pincode
                },
                {
                  "addTyp": formData.address2Type.toUpperCase(),
                  "add": formData.address2Line1,
                  "cty": formData.address2City,
                  "ste": formData.address2State,
                  "ctry": "INDIA",
                  "pin": formData.address2Pincode
                }
              ],
              "PhoneNumbers": [
                {
                  // "phoneType": formData.phone1Type.toUpperCase(),
                  "phoneType": "MOBILE",
                  "telNo": formData.phone1
                }
              ],
              "emails": [],
              "Ids": [
                {
                  "docTyp": hunterDocId.toUpperCase,
                  "docNo": formData.idValue.toUpperCase()
                }
              ]
            }
          ]
        }
      }
    };
    let crifData = {
      "REQUEST-REQUEST-FILE": {
        "HEADER-SEGMENT": {
          "PRODUCT-TYPE": "LOS-PD0011"
        },
        "APPLICANT-SEGMENT": {
          "APPLICANT-NAME": {
            NAME1: formData.fName,
            NAME2: formData.middleName,
            NAME3: formData.lName,
            NAME4: "",
            NAME5: ""
          },
          DOB: {
            "DOB-DATE": formatDate(formData.dob),
            AGE: age,
            "AGE-AS-ON": formatDate(today),
          },
          IDS: [
            {
              TYPE: formData.idType,
              VALUE: formData.idValue.toUpperCase(),
            }
          ],
          RELATIONS: [
            {
              TYPE: "Father",
              VALUE: formData.fathersName
            }
          ],
          PHONES: [
            {
              TYPE: formData.phone1Type,
              VALUE: formData.phone1
            }
          ],
          EMAILS: [
            {
              VALUE: formData.email1
            }
          ],
          GENDER: formData.gender,
          "MARITAL-STATUS": formData.maritalStatus,
          "ENTITY-ID": formData.entityId,
          ADDRESSES: [
            {
              TYPE: formData.address1Type.toUpperCase(),
              "ADDRESS-1": formData.address1Line1,
              CITY: formData.address1City,
              STATE: formData.address1State,
              PINCODE: formData.address1Pincode
            },
            {
              TYPE: formData.address2Type.toUpperCase(),
              "ADDRESS-1": formData.address2Line1,
              CITY: formData.address2City,
              STATE: formData.address2State,
              PINCODE: formData.address2Pincode

            },

          ]
        },
        "APPLICATION-SEGMENT": {
          "LOAN-TYPE": "TWL",
          "LOAN-PURPOSE": formData.loanPurpose,
          "APPLICATION-DATE": applicationDate,
          "CONSUMER-ID": consumerID,
          "APPLICATION-ID": applicationID,//FCU + DDMMYYYY + HHMMYY + random 6 digit no
          "LOAN-AMOUNT": formData.loanAmount,
          "IFSC-CODE": "",
          "BRANCH-STATE": formData.branchState,
          "OWNERSHIP-INDICATOR": "",
          breInputSegment: {
            sfRecordId: "",
            laa_app_assetcost_n: "",
            asset_category_desc: "",
            loan_amount: "",
            dealer_code: "",
            laa_advanceinstl_n: "",
            pincode: "",
            tenure: "",
            sub_product_type: "",
            co_app_applicable: "",
            co_app_dob: "",
            program_type: "",
            owned_house_proof: "",
            credit_type: "",
            request_source: "",
            request_type: "",
            location: "",
            statename: "",
            dob: "",
            qualification: "",
            monthly_income: "",
            scheme: "",
            profile: "",
            asset_make: "",
            customer_segment: "",
            pan: "",
            typeOfCustomer: "",
            downpayment: "",
            is_suvidha: "",
            manufacturer: ""
          }
        }
      }
    };
    crifData = JSON.stringify(crifData, null, 2);
    const hunterPayload = JSON.stringify(hunterData, null, 2);
    console.log(crifData);
    console.log(hunterPayload);
    try {
      // const commonHeaders = {
      //   // 'authorization': 'PmONzOGA24XLxALvN8n02366rfiFewuWUrBY1dGYcO7kBv0hgyuryh04OImhDoKC',
      //   authorization: '1234',
      //   'FTWL-MOCK': 'TRUE',
      //   'Content-Type': 'application/json',
      // };

      // Fire both requests; we want both to succeed before showing success.
      const [crifResponse, hunterResponse] = await Promise.all([
        fetch("http://localhost:8080/crifBureau", {
          method: "POST",
          headers: {
          // 'authorization': 'PmONzOGA24XLxALvN8n02366rfiFewuWUrBY1dGYcO7kBv0hgyuryh04OImhDoKC',
          'authorization': '1234',
          'FTWL-MOCK': 'TRUE',
          'Content-Type': 'application/json', // tell server it's JSON
          },
          body: crifData,
        }),
        fetch("http://localhost:8081/hunter/twlIndv", {
          method: "POST",
          headers: {
          // 'authorization': '10db646a306cc9000e2e82b99d9990e019174985e1de5fc281d8b58e5beb0e66',
          'authorization': '1234',
          // 'FTWL-MOCK': 'TRUE',
          'Content-Type': 'application/json', // tell server it's JSON
          },
          body: hunterPayload,
        })
      ]);

      const failureMessages = [];
      if (!crifResponse.ok) {
        const errorText = await crifResponse.text();
        console.log("CRIF response status:", crifResponse.status);
        failureMessages.push(`CRIF API failed: ${errorText || crifResponse.status}`);
      }
      if (!hunterResponse.ok) {
        const errorText = await hunterResponse.text();
        console.log("Hunter response status:", hunterResponse.status);
        failureMessages.push(`Hunter API failed: ${errorText || hunterResponse.status}`);
      }

      if (failureMessages.length === 0) {
        toast.success("Form submitted succesfully");
      } else {
        toast.error(failureMessages.join("\n"));
      }
    } catch (error) {
      console.log(error);
      toast.error("⚠️ Error: " + error.message);
      // alert("⚠️ Error: " + error.message);
    } finally {
      setLoading(false); //stop loading
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="card">
        <h2 className="title">Inquiry Form</h2>

        {/* Request Type */}
        {/* <fieldset>
          <legend>Request Type</legend>
          <div className="grid-3">
            <div>
              <label>Product Type *</label>
              <select name="productType" value={formData.productType} onChange={handleChange}>
                <option value="">--Select--</option>
                <option>Personal Loan</option>
                <option>Home Loan</option>
              </select>
            </div>
            <div>
              <label>Inquiry Stage *</label>
              <select name="inquiryStage" value={formData.inquiryStage} onChange={handleChange}>
                <option value="">--Select--</option>
                <option>Pre</option>
                <option>Post</option>
              </select>
            </div>
            <div>
              <label>Action Type *</label>
              <select name="actionType" value={formData.actionType} onChange={handleChange}>
                <option>New</option>
                <option>Update</option>
              </select>
            </div>
          </div>
        </fieldset> */}

        {/* Personal Details */}
        <fieldset>
          <legend>Personal Details</legend>
          <div>
            <label>Consumer Name *</label>
            <div className="grid-3">
              <input name="fName" placeholder="First" value={formData.fName} onChange={(e) => {
                setFormData({ ...formData, fName: e.target.value });
                if (!/^(?!\s*$)[a-zA-Z\s.]+$/.test(e.target.value) && e.target.value !== "") {
                  setErrors((error) => ({
                    ...error,
                    fName: `Invalid first name format`
                  }));
                }
                else if (e.target.value.length > 50) {
                  setErrors((error) => ({
                    ...error,
                    fName: `First name must be less than 100 characters`
                  }));
                }
                else {
                  setErrors((error) => {
                    const { fName: removed, ...rest } = error;
                    return rest;
                  });
                }
              }} required />
              <input name="middleName" placeholder="Middle" value={formData.middleName} onChange={(e) => {
                setFormData({ ...formData, middleName: e.target.value });
                if (!/^[a-zA-Z\s.]*$/.test(e.target.value)) {
                  setErrors((error) => ({
                    ...error,
                    middleName: `Invalid middle name format`
                  }));
                }
                else if (e.target.value.length > 50) {
                  setErrors((error) => ({
                    ...error,
                    middleName: `Middle name must be less than 100 characters`
                  }));
                }
                else {
                  setErrors((error) => {
                    const { middleName: removed, ...rest } = error;
                    return rest;
                  });
                }
              }} />
              <input name="lName" placeholder="Last" value={formData.lName} onChange={(e) => {
                setFormData({ ...formData, lName: e.target.value });
                if (!/^(?!\s*$)[a-zA-Z\s.']+$/.test(e.target.value) && e.target.value !== "") {
                  setErrors((error) => ({
                    ...error,
                    lName: `Invalid last name format`
                  }));
                }
                else if (e.target.value.length > 50) {
                  setErrors((error) => ({
                    ...error,
                    lName: `Last name must be less than 100 characters`
                  }));
                }
                else {
                  setErrors((error) => {
                    const { lName: removed, ...rest } = error;
                    return rest;
                  });
                }
              }} />
            </div>
          </div>
          <div className="grid-2">
            {/* <div>
              <label>Alias Name</label>
              <div className="grid-3">
                <input name="aliasName" placeholder="First" value={formData.aliasName} onChange={handleChange} />
              </div>
            </div> */}
            <div>
              <label>Date of Birth *</label>
              <input type="date" name="dob" value={formData.dob} max={today} onChange={handleChange} required />
            </div>
            {/* <div>
              <label>Age of Consumer</label>
              <input name="age" value={formData.age} onChange={handleChange} />
            </div> */}
            <div>
              <label>Gender *</label>
              <select name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">--Select--</option>
                <option>M</option>
                <option>F</option>
                <option>T</option>
              </select>
            </div>
            <div>
              <label>Marital Status *</label>
              <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} required>
                <option value="">--Select--</option>
                <option>Married</option>
                <option>Unmarried</option>
              </select>
            </div>
          </div>
        </fieldset>

        {/* Relationship Information */}
        <fieldset>
          <legend>Relationship Information</legend>
          <div className="grid-3">
            <div>
              <label>Father's Name *</label>
              <input name="fathersName" placeholder="Father's Name" value={formData.fathersName} onChange={(e) => {
                setFormData({ ...formData, fathersName: e.target.value });
                if (!/^[a-zA-Z\s,./\[\]\{\}\(\)\-]+$/.test(e.target.value)) {
                  setErrors((error) => ({
                    ...error,
                    fathersName: `Invalid fathers name format`
                  }));
                }
                else if (e.target.value.length > 100) {
                  setErrors((error) => ({
                    ...error,
                    fathersName: `Fathers name must be less than 100 characters`
                  }));
                }
                else {
                  setErrors((error) => {
                    const { fathersName: removed, ...rest } = error;
                    return rest;
                  });
                }
              }} required />
            </div>
            {/* <input name="mothersName" placeholder="Mother's Name" value={formData.mothersName} onChange={handleChange} />
            <input name="spouseName" placeholder="Spouse's Name" value={formData.spouseName} onChange={handleChange} /> */}
          </div>
        </fieldset>

        {/* KYC Proof */}
        <fieldset>
          <legend>KYC Proof of Identity</legend>
          <div className="grid-2">
            <div>
              <label>ID Type *</label>
              <select name="idType" value={formData.idType} onChange={handleIDChange} required>
                <option value="">--Select--</option>
                <option>PAN</option>
                <option>Voter's ID</option>
                <option>Ration Card ID</option>
                <option>Driving License</option>
                <option>Passport</option>
              </select>
            </div>
            <div>
              <label>ID Value *</label>
              <input name="idValue" placeholder="ID Value" value={formData.idValue} onChange={handleIDChange} required />
            </div>
          </div>
        </fieldset>

        {/* Contact Details */}
        <fieldset>
          <legend>Contact Details</legend>
          <div className="grid-2">
            <div>
              <div>
                <label>Address-1 Type *</label>
                <select name="address1Type" value={formData.address1Type} onChange={handleChange} required>
                  <option value="">--Type--</option>
                  <option>Company</option>
                  <option>Current</option>
                  <option>DP Default</option>
                  <option>Foreign</option>
                  <option>Military</option>
                  <option>Other</option>
                  <option>Permanent</option>
                  <option>Residence</option>
                  <option>Untagged</option>
                  <option>Res Cum Off</option>
                </select>
              </div>
              <div>
                <label>Address-1 *</label>
                <input name="address1Line1" placeholder="House, Building" value={formData.address1Line1} onChange={(e) => {
                  const value = e.target.value;
                  setFormData({ ...formData, address1Line1: value });
                  if (value.length > 300) {
                    setErrors({ ...errors, address1Line1: "Address 1 Line 1 must be less than 300 characters" });
                  } else {
                    const { address1Line1, ...rest } = errors;
                    setErrors(rest); // clear error if valid
                  }
                }} required />
              </div>
              <div>
                <label>City *</label>
                <input name="address1City" placeholder="City / Tehsil" value={formData.address1City} onChange={(e) => {
                  const value = e.target.value;
                  setFormData({ ...formData, address1City: value });
                  if (value.length > 100) {
                    setErrors({ ...errors, address1City: "Address 1 City must be less than 100 characters" });
                  } else {
                    const { address1City, ...rest } = errors;
                    setErrors(rest); // clear error if valid
                  }
                }} required />
              </div>
              <div>
                <label>Pincode *</label>
                <input name="address1Pincode" placeholder="Pincode" value={formData.address1Pincode} required
                  onChange={(e) => {
                    const value = e.target.value;
                    // allow only digits, max 6 characters
                    if (/^\d{0,6}$/.test(value)) {
                      setFormData({ ...formData, address1Pincode: value });

                      // Validation
                      if (value.length === 6 && !/^[1-9][0-9]{5}$/.test(value)) {
                        setErrors({ ...errors, address1Pincode: "Invalid Address 1 PIN code" });
                      } else if (value.length > 0 && value.length < 6) {
                        setErrors({ ...errors, address1Pincode: "Address 1 PIN code must be 6 digits" });
                      } else {
                        const { address1Pincode, ...rest } = errors;
                        setErrors(rest); // clear error if valid
                      }
                    }
                  }} />
              </div>

              <div>
                <label>State *</label>
                <select name="address1State" value={formData.address1State} onChange={handleChange} required>
                  <option value="">--State--</option>
                  <option>Andaman And Nicobar</option>
                  <option>Andhra Pradesh</option>
                  <option>Arunachal Pradesh</option>
                  <option>Assam</option>
                  <option>Bihar</option>
                  <option>Chandigarh</option>
                  <option>Chattisgarh</option>
                  <option>Dadra And Nagar Haveli</option>
                  <option>Daman and Diu</option>
                  <option>Delhi</option>
                  <option>Goa</option>
                  <option>Gujrat</option>
                  <option>Haryana</option>
                  <option>Himachal Pradesh</option>
                  <option>Jammu And Kashmir</option>
                  <option>Jharkhand</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Ladakh</option>
                  <option>Lakshadweep</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Manipur</option>
                  <option>Meghalaya</option>
                  <option>Mizoram</option>
                  <option>Nagaland</option>
                  <option>Odisha</option>
                  <option>Orissa</option>
                  <option>Paschim Banga</option>
                  <option>Pondicherry</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Sikkim</option>
                  <option>Tamil Nadu</option>
                  <option>Telangana</option>
                  <option>Tripura</option>
                  <option>Uttar Pradesh</option>
                  <option>Uttarakhand</option>
                  <option>Uttaranchal</option>
                  <option>West Bengal</option>
                </select>
              </div>
            </div>
            <div>
              <div>
                <label>Address-2 Type </label>
                <select name="address2Type" value={formData.address2Type} onChange={handleChange}>
                  <option value="">--Type--</option>
                  <option>Company</option>
                  <option>Current</option>
                  <option>DP Default</option>
                  <option>Foreign</option>
                  <option>Military</option>
                  <option>Other</option>
                  <option>Permanent</option>
                  <option>Residence</option>
                  <option>Untagged</option>
                  <option>Res Cum Off</option>
                </select>
              </div>
              <div>
                <label>Address-2 </label>
                <input name="address2Line1" placeholder="House, Building" value={formData.address2Line1} onChange={(e) => {
                  const value = e.target.value;
                  setFormData({ ...formData, address2Line1: value });
                  if (value.length > 300) {
                    setErrors({ ...errors, address2Line1: "Address 2 Line 1 must be less than 300 characters" });
                  } else {
                    const { address2Line1, ...rest } = errors;
                    setErrors(rest); // clear error if valid
                  }
                }} />
              </div>
              <div>
                <label>City</label>
                <input name="address2City" placeholder="City / Tehsil" value={formData.address2City} onChange={(e) => {
                  const value = e.target.value;
                  setFormData({ ...formData, address2City: value });
                  if (value.length > 100) {
                    setErrors({ ...errors, address2City: "Address 2 City must be less than 100 characters" });
                  } else {
                    const { address2City, ...rest } = errors;
                    setErrors(rest); // clear error if valid
                  }
                }} />
              </div>
              <div>
                <label>Pincode</label>
                <input name="address2Pincode" placeholder="Pincode" value={formData.address2Pincode}
                  onChange={(e) => {
                    const value = e.target.value;
                    // allow only digits, max 6 characters
                    if (/^\d{0,6}$/.test(value)) {
                      setFormData({ ...formData, address2Pincode: value });

                      // Validation
                      if (value.length === 6 && !/^[1-9][0-9]{5}$/.test(value)) {
                        setErrors({ ...errors, address2Pincode: "Invalid Address 2 PIN code" });
                      } else if (value.length > 0 && value.length < 6) {
                        setErrors({ ...errors, address2Pincode: "Address 2 PIN code must be 6 digits" });
                      } else {
                        const { address2Pincode, ...rest } = errors;
                        setErrors(rest); // clear error if valid
                      }
                    }
                  }} />
              </div>

              <div>
                <label>State</label>
                <select name="address2State" value={formData.address2State} onChange={handleChange}>
                  <option value="">--State--</option>
                  <option>Andaman And Nicobar</option>
                  <option>Andhra Pradesh</option>
                  <option>Arunachal Pradesh</option>
                  <option>Assam</option>
                  <option>Bihar</option>
                  <option>Chandigarh</option>
                  <option>Chattisgarh</option>
                  <option>Dadra And Nagar Haveli</option>
                  <option>Daman and Diu</option>
                  <option>Delhi</option>
                  <option>Goa</option>
                  <option>Gujrat</option>
                  <option>Haryana</option>
                  <option>Himachal Pradesh</option>
                  <option>Jammu And Kashmir</option>
                  <option>Jharkhand</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Ladakh</option>
                  <option>Lakshadweep</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Manipur</option>
                  <option>Meghalaya</option>
                  <option>Mizoram</option>
                  <option>Nagaland</option>
                  <option>Odisha</option>
                  <option>Orissa</option>
                  <option>Paschim Banga</option>
                  <option>Pondicherry</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Sikkim</option>
                  <option>Tamil Nadu</option>
                  <option>Telangana</option>
                  <option>Tripura</option>
                  <option>Uttar Pradesh</option>
                  <option>Uttarakhand</option>
                  <option>Uttaranchal</option>
                  <option>West Bengal</option>
                </select>
              </div>
            </div>
          </div>
        </fieldset>

        {/* Contact Information */}
        <fieldset>
          <legend>Contact Information</legend>
          <div className="grid-2">
            <div>
              <label>Phone Number 1 *</label>
              <div className="grid-2">
                <select name="phone1Type" value={formData.phone1Type} onChange={handleChange} required>
                  <option value="">--Type--</option>
                  <option>Company</option>
                  <option>Foreign</option>
                  <option>Mobile</option>
                  <option>Other</option>
                  <option>Permanent</option>
                  <option>Residence</option>
                  <option>Untagged</option>
                </select>
                <div>
                  <input name="phone1" placeholder="Phone Number 1" value={formData.phone1} onChange={handleChange} required />
                </div>
              </div>
              <input name="email1" placeholder="Email-1" value={formData.email1} onChange={handleChange} />
            </div>
          </div>
        </fieldset>

        { /* Branch/Center */}
        <fieldset>
          <legend>Branch / Center Details</legend>
          <div className="grid-3">
            <div>
              <label>Branch State *</label>
              <select name="branchState" value={formData.branchState} onChange={handleChange} required>
                <option value="">--Branch-State--</option>
                <option>Andaman And Nicobar</option>
                <option>Andhra Pradesh</option>
                <option>Arunachal Pradesh</option>
                <option>Assam</option>
                <option>Bihar</option>
                <option>Chandigarh</option>
                <option>Chattisgarh</option>
                <option>Dadra And Nagar Haveli</option>
                <option>Daman and Diu</option>
                <option>Delhi</option>
                <option>Goa</option>
                <option>Gujrat</option>
                <option>Haryana</option>
                <option>Himachal Pradesh</option>
                <option>Jammu And Kashmir</option>
                <option>Jharkhand</option>
                <option>Karnataka</option>
                <option>Kerala</option>
                <option>Ladakh</option>
                <option>Lakshadweep</option>
                <option>Madhya Pradesh</option>
                <option>Maharashtra</option>
                <option>Manipur</option>
                <option>Meghalaya</option>
                <option>Mizoram</option>
                <option>Nagaland</option>
                <option>Odisha</option>
                <option>Orissa</option>
                <option>Paschim Banga</option>
                <option>Pondicherry</option>
                <option>Punjab</option>
                <option>Rajasthan</option>
                <option>Sikkim</option>
                <option>Tamil Nadu</option>
                <option>Telangana</option>
                <option>Tripura</option>
                <option>Uttar Pradesh</option>
                <option>Uttarakhand</option>
                <option>Uttaranchal</option>
                <option>West Bengal</option>
              </select>
            </div>
            <div>
              <label>Branch Name</label>
              <input name="branchName" placeholder="Branch Name" value={formData.branchName} onChange={handleChange} />
            </div>
            <div>
              <label>Center Name</label>
              <input name="centerName" placeholder="Center Name" value={formData.centerName} onChange={handleChange} />
            </div>
          </div>
        </fieldset>

        {/* Application Details */}
        <fieldset>
          <legend>Application Details</legend>
          <div className="grid-3">
            <div>
              <label>Loan Type *</label>
              <select name="loanType" value={formData.loanType} onChange={handleChange} required>
                <option value="TWL">TWL</option>
                {/* <option>LPLCD</option>
                <option>Other</option>
                <option>RUC</option>
                <option>RUFCD</option> */}
                {/* <option>TWL</option> */}
                {/* <option>UC</option> */}
                {/* <option>WCTL</option> */}
              </select>
            </div>
            <div>
              <label>Loan Purpose *</label>
              <input name="loanPurpose" placeholder="Loan Purpose" value={formData.loanPurpose} onChange={handleChange} required />
            </div>
            <div>
              <label>Loan Amount *</label>
              <input type="number" name="loanAmount" placeholder="Loan Amount" value={formData.loanAmount} onChange={(e) => {
                setFormData({ ...formData, loanAmount: e.target.value });
                if ((!/^(?:\d+\.\d*|\d+|\.\d+)$/.test(e.target.value) || (/^0+(\.0+)?$/.test(e.target.value))) && e.target.value !== "") {
                  setErrors((error) => ({
                    ...error,
                    loanAmount: `Invalid loan amount format`
                  }));
                }
                else if (e.target.value.length > 50) {
                  setErrors((error) => ({
                    ...error,
                    loanAmount: `Loan amount must be less than 50 digits`
                  }));
                }
                else {
                  setErrors((error) => {
                    const { loanAmount: removed, ...rest } = error;
                    return rest;
                  });
                }
              }} required />
            </div>
            <div>
              <label>Term *</label>
              <input
                type="number"
                name="term"
                placeholder="Term"
                value={formData.term}
                onChange={(e) => {
                  const value = e.target.value;
                  // update state
                  setFormData({ ...formData, term: value });

                  // validate minimum value
                  if (value !== "" && Number(value) < 1) {
                    setErrors((error) => ({
                      ...error,
                      term: "Term must be greater than or equal to 1"
                    }));
                  } else {
                    setErrors((error) => {
                      const { term: removed, ...rest } = error;
                      return rest;
                    });
                  }
                }}
                required
              />
            </div>
            <div>
              <label>Entity ID</label>
              <input name="entityId" placeholder="Entity ID" value={formData.entityId} onChange={handleChange} />
            </div>
            <div>
              <label>Bank ID</label>
              <input name="bankId" placeholder="Bank ID" value={formData.bankId} onChange={handleChange} />
            </div>

          </div>
        </fieldset>
        <ul>
          {Object.entries(errors).map(([key, value]) => (
            <li key={key}>
              <p className="error form-message">{value}</p>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button type="submit" disabled={loading} >{loading ? "Submitting..." : "SUBMIT"}</button>
        </div>
      </form>
      {/* 🔹 Container to display toasts */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
