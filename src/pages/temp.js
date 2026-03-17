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
          "productCode": formData.loanType,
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
                  "phoneType": formData.phone1Type,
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
    console.log(crifData);
    try {
      // Example: POST to an API endpoint
      const response = await fetch("http://localhost:8080/crifBureau", {
        method: "POST",
        headers: {
          // 'authorization': 'PmONzOGA24XLxALvN8n02366rfiFewuWUrBY1dGYcO7kBv0hgyuryh04OImhDoKC',
          'authorization': '1234',
          'FTWL-MOCK': 'TRUE',
          'Content-Type': 'application/json', // tell server it's JSON
        },
        body: crifData,
      });

      if (response.ok) {
        toast.success("✅ Form submitted successfully.");
      } else {
        const errorText = await response.text();
        console.log("Response status:", response.status);
        toast.error("❌ Failed to submit form: \n" + errorText);
      }
    } catch (error) {
      console.log(error);
      toast.error("⚠️ Error: " + error.message);
      // alert("⚠️ Error: " + error.message);
    } finally {
      setLoading(false); //stop loading
    }
  };