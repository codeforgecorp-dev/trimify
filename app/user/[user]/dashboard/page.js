"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import { X, Lock, Sparkles, Copy, Edit3, QrCode, Trash2, BarChart2, Info, ArrowRight, Check, AlertTriangle, Calendar, Clock } from "lucide-react";
import QRCodeGenerator from "@/app/components/QRCodeGenerator";
import Image from "next/image";
import Logout from "@/app/components/Logout";
import AuthWrapper from "@/app/components/AuthWrapper";
import Head from "next/head";
import { useParams } from "next/navigation";
import Upgrade2premium from "@/app/components/Upgrade2premium";
import { useTheme } from "@/app/components/ThemeContext";

export default function Page() {
  const { isClassic } = useTheme();
  const [data, setdata] = useState([]);
  const [Loading, setLoading] = useState(false);
  const [LongUrl, setLongUrl] = useState("");
  const [ShortName, setShortName] = useState("");
  const [Msg, setMsg] = useState("");
  const [On, setOn] = useState(false);
  const [ActiveModalShortName, setActiveModalShortName] = useState("");
  const [showDeleteConfirmation, setshowDeleteConfirmation] = useState(false);
  const [showPersonalDetails, setshowPersonalDetails] = useState(false);
  const [personalDetails, setpersonalDetails] = useState();
  const [showEditBox, setshowEditBox] = useState(false);
  const [changeUsername, setchangeUsername] = useState(false);
  const [newUsername, setnewUsername] = useState("");
  const [showMoreFeature, setshowMoreFeature] = useState(false);
  const [isPremium, setisPremium] = useState(false);
  const [addUTMTracking, setaddUTMTracking] = useState(false);
  const [utmSource, setutmSource] = useState("");
  const [showSources, setshowSources] = useState(false);
  const [utmMedium, setutmMedium] = useState("");
  const [showMediums, setshowMediums] = useState(false);
  const [utmCampaign, setutmCampaign] = useState("");
  const [showLinkRules, setshowLinkRules] = useState(false);
  const [expiryDate, setexpiryDate] = useState();
  const [expiryConfirmed, setExpiryConfirmed] = useState(false);
  const [maxClick, setmaxClick] = useState("");
  const [showDateError, setshowDateError] = useState(false);
  const [showMaxNumberError, setshowMaxNumberError] = useState();
  const [infoBox, setinfoBox] = useState(false);
  const [showPasswordBox, setshowPasswordBox] = useState(false);
  const [showPasswordError, setshowPasswordError] = useState("");
  const [passwordConfirmed, setpasswordConfirmed] = useState(false);
  const [password, setpassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [newshortName, setnewshortName] = useState(null);
  const [utmnewSource, setutmnewSource] = useState(null);
  const [utmnewMedium, setutmnewMedium] = useState(null);
  const [utmnewCampaign, setutmnewCampaign] = useState(null);
  const [expireAt, setexpireAt] = useState(null);
  const [newmaxClicks, setnewmaxClicks] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [showConflictError, setshowConflictError] = useState(false);
  const [showLenghtError, setshowLenghtError] = useState(false);
  const [showUpgradeBox, setshowUpgradeBox] = useState(false);

  const [changeShortName, setChangeShortName] = useState(false);
  const [changeUtmSource, setChangeUtmSource] = useState(false);
  const [changeUtmMedium, setChangeUtmMedium] = useState(false);
  const [changeUtmCampaign, setChangeUtmCampaign] = useState(false);
  const [changeExpireAt, setChangeExpireAt] = useState(false);
  const [changeMaxClicks, setChangeMaxClicks] = useState(false);
  const [showexpiryDateError, setshowexpiryDateError] = useState(false);
  const hasUTM =
    selectedItem?.utm?.source ||
    selectedItem?.utm?.medium ||
    selectedItem?.utm?.campaign;

  const [Editing, setEditing] = useState(false);
  const [linkID, setlinkID] = useState("");
  const params = useParams();
  const username = params.user;
  const utmSources = [
    "google",
    "facebook",
    "instagram",
    "twitter",
    "linkedin",
    "youtube",
    "email",
    "newsletter",
    "direct",
    "referral",
    "other",
  ];
  const utmMediums = [
    "cpc",
    "organic",
    "social",
    "email",
    "referral",
    "display",
    "affiliate",
    "sms",
    "push",
    "other",
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/userdata/${username}`);

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data1 = await response.json();
      if (data1.Verification === true) {
        setisPremium(true);
      }
      if (Array.isArray(data1.urls)) {
        setdata(data1.urls);
      } else {
        toast.error("Invalid data format, try again later");
      }
    } catch (error) {
      toast.warn("Server Error, try again later");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [username]);

  const handleDelete = async (item) => {
    try {
      const deleteUrl = await fetch(`/api/userdata/${username}/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ShortName: item }),
      });
      const response = await deleteUrl.json();
      if (deleteUrl.ok) {
        toast.success("URL deleted successfully", {
          position: "top-right",
          autoClose: 1000,
        });

        setdata((prevData) => prevData.filter((url) => url.ShortName !== item));
      }
    } catch (err) {
      toast.error("Failed to delete URL", {
        position: "top-right",
        autoClose: 1000,
      });
    }
  };

  async function handleDeleteAll() {
    setshowDeleteConfirmation(false);
    if (data.length === 0) {
      toast.error("No Link Found", {
        position: "top-right",
        autoClose: 1000,
      });
      return;
    }
    try {
      const deleteALL = await fetch(`/api/userdata/${username}?deleteALL=true`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ UserName: username }),
      });
      let response = await deleteALL.json();

      if (response.success) {
        toast.success("ALL Links Deleted", {
          position: "top-right",
          autoClose: 1000,
        });
        setdata([]);
      } else if (response.error) {
        toast.error("Failed to Delete", {
          position: "top-right",
          autoClose: 1000,
        });
      }
    } catch (err) {
      toast.error("Failed to Delete", {
        position: "top-right",
        autoClose: 1000,
      });
    }
  }

  const handleCopy = (url) => {
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Short URL Copied", {
        position: "top-right",
        autoClose: 1000,
      });
    });
  };

  async function GenerateUrl() {
    if (Editing) {
      setEditing(false);
    }
    if (!LongUrl.trim() || !ShortName.trim()) {
      toast.warn("Please Fill Both Input Fields!", {
        position: "top-right",
        autoClose: 1000,
      });
      return;
    }
    if (addUTMTracking === true && !utmMedium && !utmSource) {
      toast.warn("Please Fill Source and Medium Fields", {
        position: "top-right",
        autoClose: 1000,
      });
      return;
    }
    let formattedUrl = LongUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = "https://" + formattedUrl;
    }

    if (!isValidURL(formattedUrl)) {
      toast.error("Invalid URL", { position: "top-right", autoClose: 1000 });
      return;
    }
    setLoading(true);
    try {
      let Time = await Date.now();
      let time = new Date(Time).toLocaleTimeString();
      let dateStr = new Date(Time).toLocaleDateString();

      const response = await fetch(`/api/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          LongUrl: LongUrl,
          ShortName: ShortName,
          time: time,
          date: dateStr,
          passwordSet: password,
          clicks: 0,
          utm: {
            utm_Source: utmSource,
            utm_Medium: utmMedium,
            utm_Campaign: utmCampaign,
          },
          expirydate: expiryDate,
          maxClicks: maxClick,
        }),
      });

      let result = await response.json();
      setMsg(result.ShortName);

      if (!response.ok) {
        toast.warn("Short Name already exists", {
          position: "top-right",
          autoClose: 1000,
        });

        setShortName("");
        return;
      } else {
        toast.success("Short Link Created", {
          position: "top-right",
          toastId: "short-link-created",
          autoClose: 1000,
        });
        setExpiryConfirmed(false);
        setpasswordConfirmed(false);
        setpassword("");
        setconfirmPassword("");
        setutmCampaign("");
        setutmMedium("");
        setutmSource("");
        setaddUTMTracking(false);
        setshowMoreFeature(false);
        let date = new Date().toLocaleDateString();
        let time = new Date().toLocaleTimeString();
        const newUrl = {
          LongUrl: LongUrl,
          ShortName: ShortName,
          fullShortUrl: `${process.env.NEXT_PUBLIC_HOST_URL}/${ShortName}`,
          date: date,
          time: time,
          createdAt: new Date().toISOString(),
        };
        setdata((prevData) => [newUrl, ...prevData]);
        setOn(false);
        setMsg("");

        setTimeout(() => {
          setMsg(result.fullShortUrl);
          setOn(true);
        }, 0);

        setLongUrl("");
        setShortName("");
      }
    } catch (err) {
      toast.warn("Server error Try again later", {
        position: "top-right",
        autoClose: 1000,
      });
    } finally {
      setLoading(false);
    }
  }

  function isValidURL(userURL) {
    try {
      const url = new URL(userURL);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  }

  const handleEdit = (ShortName, LongUrl, id) => {
    try {
      setEditing(true);
      setLongUrl(LongUrl);
      setShortName(ShortName);
      setlinkID(id);
    } finally {
    }
  };

  async function handleEditCancel() {
    setshowLenghtError(false);
    setshowConflictError(false);
    setshowexpiryDateError(false);
    setChangeExpireAt(false);
    setChangeMaxClicks(false);
    setChangeUtmCampaign(false);
    setChangeUtmMedium(false);
    setChangeUtmSource(false);
    setChangeShortName(false);
    setshowEditBox(false);
    setnewmaxClicks(null);
    setnewshortName(null);
    setutmnewCampaign(null);
    setutmnewMedium(null);
    setexpireAt(null);
    setutmnewSource(null);
    setEditingItem(null);
  }

  async function handleUpdate(id, ShortName) {
    setshowexpiryDateError(false);
    setshowConflictError(false);
    setshowLenghtError(false);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(expireAt);
    selectedDate.setHours(0, 0, 0, 0);
    if (!newshortName || newshortName.length <= 0) {
      setshowLenghtError(true);
      return;
    }
    if (expireAt !== null && selectedDate < today) {
      setshowexpiryDateError(true);
      return;
    } else {
      setshowexpiryDateError(false);
    }
    try {
      setLoading(true);
      let req2updateData = await fetch(`/api/userdata/${username}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          linkid: id,
          shortName: newshortName,
          newexpireAt: expireAt,
          utmCampaign: utmnewCampaign,
          utmSource: utmnewSource,
          utmMedium: utmnewMedium,
          maxClicks: newmaxClicks,
        }),
      });
      let response = await req2updateData.json();
      if (response.conflict) {
        setshowConflictError(true);
        setLoading(false);
        return;
      }
      if (response.success) {
        toast.success("Data updated Successfully", {
          position: "top-right",
          autoClose: 1000,
        });

        setChangeExpireAt(false);
        setChangeMaxClicks(false);
        setChangeUtmCampaign(false);
        setChangeUtmMedium(false);
        setChangeUtmSource(false);
        setChangeShortName(false);
        setshowEditBox(false);

        setnewmaxClicks(null);
        setnewshortName(null);
        setutmnewCampaign(null);
        setutmnewMedium(null);
        setexpireAt(null);
        setutmnewSource(null);
        setEditingItem(null);
        fetchData();
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  }

  async function getPersonaDetails() {
    let personalDetails2 = await fetch(
      `/api/userdata/${username}?personalDetails=true`
    );
    let response = await personalDetails2.json();
    setpersonalDetails(response.detailObject);
  }

  useEffect(() => {
    if (showPersonalDetails) getPersonaDetails();
  }, [showPersonalDetails]);

  async function changeUserName() {
    if (!newUsername.trim()) {
      toast.warn("Please enter a valid username", {
        position: "top-right",
        autoClose: 1000,
      });
      return;
    }

    try {
      const response = await fetch(
        `/api/userdata/${username}?changeUsername=true`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            Username: newUsername.trim(),
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        toast.success("Username updated!", {
          position: "top-right",
          autoClose: 1000,
        });
        localStorage.removeItem("Token");
        setchangeUsername(false);
        window.location.href = "/login";
      } else {
        toast.error(result?.error || "Failed to update username", {
          position: "top-right",
          autoClose: 1000,
        });
      }
    } catch (err) {
      toast.error("Server error while changing username", {
        position: "top-right",
        autoClose: 1000,
      });
    }
  }

  async function handleMoreFeatures() {
    if (ShortName === "" || LongUrl === "") {
      toast.error("Please fill both inputs First", {
        position: "top-right",
        autoClose: 1000,
      });
      return;
    }
    setshowMoreFeature(!showMoreFeature);
  }

  async function handleDone() {
    setshowDateError(false);
    setshowMaxNumberError(false);

    if (expiryDate) {
      const selectedDate = new Date(expiryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        setshowDateError(true);
        return;
      }
    }

    if (maxClick !== "" && Number(maxClick) <= 0) {
      setshowMaxNumberError(true);
      return;
    }

    setshowLinkRules(false);
    setExpiryConfirmed(true);
  }

  async function handlePassword() {
    setshowPasswordError("");
    if (password !== confirmPassword) {
      setshowPasswordError("Password do not matches");
      return;
    } else if (password.length < 6 || password.includes(" ")) {
      setshowPasswordError("");
      setshowPasswordError("Password must be at least 6 characters long and not contain spaces");
      return;
    }
    setpasswordConfirmed(true);
    setshowPasswordBox(false);
  }

  async function handleRemovePassword() {
    setpassword("");
    setconfirmPassword("");
    setpasswordConfirmed(!passwordConfirmed);
  }

  async function handleRemoveRules() {
    setexpiryDate("");
    setmaxClick("");
    setExpiryConfirmed(!expiryConfirmed);
  }

  const renderUTMValue = (value) => (value ? value : "(Not Set)");

  function truncateUrl(url, maxLength = 60) {
    if (url?.length <= maxLength) return url;
    const start = url?.slice(0, 50);
    const end = url?.slice(-20);
    return `${start}***${end}`;
  }

  if (isClassic) {
    return (
      <>
        <ToastContainer className={"pt-12"} />
        <Logout
          username={username}
          setshowDeleteConfirmation={setshowDeleteConfirmation}
          setshowPersonalDetails={setshowPersonalDetails}
        />
        <AuthWrapper username={username} />

        <Head>
          <title>User Dashboard - Trimify</title>
          <meta
            name="description"
            content="A separate dashboard provided by TRIMIFY to its logged user in which they can create custom links and manage them"
          />
        </Head>

        <div
          className="hero flex flex-col items-center md:p-4 text-gray-800"
          style={{ minHeight: "calc(100vh - 63px)", height: "full" }}
        >
          <div className="md:my-2 bg-gray-100 mx-auto max-w-[210vh] w-full min-h-[60vh] rounded-xl flex flex-col gap-3 z-10 p-6 md:rounded-2xl">
            <h2 className="text-4xl md:text-5xl text-center mt-2 bree-bold">
              Trimify Control Room
            </h2>
            <div className="w-full gap-2 flex flex-col justify-between mt-6 md:mt-8 relative">
              <h2 className="text-gray-800 text-xl md:text-2xl poppins-bold">
                Create New Short Link
              </h2>
              <div className="flex flex-col md:flex-row gap-2 w-full">
                <input
                  aria-label="Enter the long URL"
                  name="Enter the long URL"
                  type="url"
                  title="Enter the long url"
                  autoComplete="on"
                  autoFocus
                  className="w-full focus:ring-1 focus:ring-gray-400 flex-grow bg-white p-4 rounded-[4px] outline-none text-gray-700"
                  placeholder="Paste Long Url"
                  value={LongUrl}
                  onChange={(e) => setLongUrl(e.target.value)}
                />
                <input
                  aria-label="Enter the Short Name"
                  name="Enter the Name"
                  type="text"
                  title="Enter the Short Name"
                  autoComplete="on"
                  className="md:w-[30%] focus:ring-1 focus:ring-gray-400 flex-grow bg-white p-4 rounded-[4px] outline-none text-gray-700"
                  placeholder="Write short Name"
                  onChange={(e) => setShortName(e.target.value)}
                  value={ShortName}
                />

                <div className="relative md:w-[280px]">
                  <button
                    className="relative w-full h-full bg-white text-black rounded-[2px] flex justify-center items-center p-1 gap-1 poppins-semi cursor-pointer"
                    onClick={handleMoreFeatures}
                    disabled={!isPremium}
                  >
                    More Options
                    <span className="transition-all duration-300 ease-in-out">
                      <Image
                        src={showMoreFeature ? "/up.png" : "/down.png"}
                        width={showMoreFeature ? 24 : 28}
                        height={showMoreFeature ? 24 : 28}
                        alt="toggle"
                      />
                    </span>
                  </button>

                  {!isPremium && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] cursor-not-allowed rounded-[2px]">
                      <Image src="/lock.png" width={28} height={28} alt="Locked" onClick={() => setshowUpgradeBox(true)} />
                    </div>
                  )}

                  {showMoreFeature && (
                    <ul className="absolute z-20 bg-white border border-green-400 rounded-b-md shadow-md w-[150px]">
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setaddUTMTracking(!addUTMTracking);
                          setshowMoreFeature(false);
                        }}
                      >
                        ADD UTM
                      </li>
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setshowLinkRules(!showLinkRules);
                          setshowMoreFeature(false);
                        }}
                      >
                        Expiry Rules
                      </li>
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setshowPasswordBox(!showPasswordBox);
                          setshowMoreFeature(false);
                        }}
                      >
                        Add Password
                      </li>
                    </ul>
                  )}
                  {showUpgradeBox && <Upgrade2premium setshowUpgradeBox={setshowUpgradeBox} />}
                </div>
                {!addUTMTracking && (
                  <button
                    className="md:ml-2 p-2 md:w-[20%] rounded-[8px] cursor-pointer bg-gray-800 text-white hover:bg-gray-700 text-sm md:text-base"
                    title="Count Clicks on URL"
                    aria-label="Count Clicks on URL"
                    name="Click Counter"
                    onClick={GenerateUrl}
                  >
                    {Editing ? "Save Now" : "Create Now"}
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-4 flex-col md:flex-row mt-2 md:items-center">
              {expiryConfirmed && (
                <div className="flex items-center gap-1 text-green-600 text-xl poppins-semi mt-1">
                  <span>✔</span>
                  <span>Expiry Rules applied</span>
                  <button
                    className="border-b-2 border-red-600 text-black bg-white rounded-sm px-1 ml-2 cursor-pointer hover:bg-red-300 transition-all ease-in-out duration-300"
                    onClick={handleRemoveRules}
                  >
                    Remove
                  </button>
                </div>
              )}
              {passwordConfirmed && (
                <div className="flex items-center gap-1 text-green-600 text-xl poppins-semi mt-1">
                  <span>✔</span>
                  <span>Password Protection Applied</span>
                  <button
                    className="border-b-2 border-red-600 text-black bg-white rounded-sm px-1 ml-2 cursor-pointer hover:bg-red-300 transition-all ease-in-out duration-300"
                    onClick={handleRemovePassword}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {addUTMTracking && (
              <div className="flex flex-col flex-wrap gap-2 h-auto">
                <h2 className="inter-semi text-xl">ADD UTM Tracking</h2>
                <div className="flex flex-wrap gap-4">
                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Source"
                      className="w-full border-b-3 border-green-300 bg-white p-4 pr-12 rounded-t-[12px] outline-none text-gray-700"
                      type="text"
                      value={utmSource}
                      onChange={(e) => setutmSource(e.target.value)}
                    />
                    <Image
                      onClick={() => setshowSources((prev) => !prev)}
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                    {showSources && (
                      <ul className="absolute z-10 w-full bg-white border border-green-400 rounded-b-md shadow-md">
                        {utmSources.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 hover:bg-green-100 cursor-pointer"
                            onClick={() => {
                              setutmSource(item);
                              setshowSources(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Medium"
                      className="w-full bg-white p-4 rounded-t-[12px] border-b-3 border-green-300 outline-none text-gray-700"
                      type="text"
                      value={utmMedium}
                      onChange={(e) => setutmMedium(e.target.value)}
                    />
                    <Image
                      onClick={() => setshowMediums((prev) => !prev)}
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                    {showMediums && (
                      <ul className="absolute z-10 w-full bg-white border border-green-400 rounded-b-md shadow-md">
                        {utmMediums.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 hover:bg-green-100 cursor-pointer"
                            onClick={() => {
                              setutmMedium(item);
                              setshowMediums(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Campaign"
                      className="w-full bg-white p-4 rounded-t-[12px] border-b-3 border-green-300 outline-none text-gray-700"
                      type="text"
                      value={utmCampaign}
                      onChange={(e) => setutmCampaign(e.target.value)}
                    />
                    <Image
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                  </div>

                  <button className="bg-gray-800 text-white p-4 rounded-[8px] cursor-pointer" onClick={GenerateUrl}>
                    Add Tracking
                  </button>
                </div>
              </div>
            )}

            {showLinkRules && (
              <div className="inset-1 z-10 fixed backdrop-blur-sm border-b border-1 border-green-400 flex items-center justify-center">
                <div className="bg-white md:min-h-[60vh] rounded-xl p-4 md:min-w-[70vh] flex flex-col gap-10">
                  <h2 className="inter-semi text-2xl pt-2">Link Expiry Rules</h2>
                  <div className="flex flex-col gap-4 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Select Expiry Date:</h3>
                    <input type="date" className="outline-none" required={true} onChange={(e) => setexpiryDate(e.target.value)} />
                  </div>
                  <p className="mt-[-33px] text-red-900">The Link will expire on 12AM night</p>
                  {showDateError && <p className="text-red-800 mt-[-30px] poppins-semi">Please select a future expiry date.</p>}

                  <div className="flex flex-col gap-4 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Maximum Number of Clicks:</h3>
                    <input
                      type="number"
                      className="outline-none"
                      placeholder="e.g : 10 (Optional)"
                      onChange={(e) => setmaxClick(e.target.value)}
                    />
                  </div>
                  {showMaxNumberError && <p className="text-red-800 mt-[-30px] poppins-semi">Number must be above 0</p>}

                  <div className="flex gap-4 justify-end md:mt-12">
                    <button
                      className="cursor-pointer bg-red-300 p-2 rounded-md hover:bg-red-200 transition-all ease-in-out duration-200"
                      onClick={() => {
                        setshowLinkRules(false);
                        setshowDateError(false);
                        setshowMaxNumberError(false);
                      }}
                    >
                      Close
                    </button>
                    <button
                      className="cursor-pointer bg-green-300 p-2 rounded-md hover:bg-green-200 transition-all ease-in-out duration-200"
                      onClick={handleDone}
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showPasswordBox && (
              <div className="inset-1 z-10 fixed backdrop-blur-sm border-b border-1 border-green-400 flex items-center justify-center">
                <div className="bg-white md:min-h-[60vh] rounded-xl p-4 md:min-w-[70vh] flex flex-col gap-10">
                  <h2 className="inter-semi text-2xl pt-2">Add Password Protection 🔒</h2>
                  <div className="flex flex-col gap-2 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Enter Password:</h3>
                    <input
                      type="password"
                      className="outline-none bg-gray-50 p-2 rounded-t-[8px]"
                      value={password}
                      placeholder="Write Password Here"
                      required={true}
                      onChange={(e) => setpassword(e.target.value)}
                    />
                  </div>
                  <p className="mt-[-33px] text-red-900">The Link password can't be changed</p>
                  {showPasswordError && <p className="text-red-800 mt-[-30px] poppins-semi">{showPasswordError}</p>}

                  <div className="flex flex-col gap-2 border-b-2 border-green-400 mt-[-10px]">
                    <h3 className="poppins-bold text-lg">Confirm Password:</h3>
                    <input
                      type="password"
                      className="outline-none bg-gray-50 p-2 rounded-t-[8px]"
                      value={confirmPassword}
                      placeholder="Re-enter Password Here"
                      onChange={(e) => setconfirmPassword(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-4 justify-end md:mt-12">
                    <button
                      className="cursor-pointer bg-red-300 p-2 rounded-md hover:bg-red-200 transition-all ease-in-out duration-200"
                      onClick={() => {
                        setshowPasswordBox(false);
                        setshowPasswordError("");
                        setpassword("");
                        setconfirmPassword("");
                      }}
                    >
                      Close
                    </button>
                    <button
                      className="cursor-pointer bg-green-300 p-2 rounded-md hover:bg-green-200 transition-all ease-in-out duration-200"
                      onClick={handlePassword}
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center px-2 mt-4">
              <h2 className="font-bold text-xl md:text-2xl mt-1 text-start">
                Your URLs ({data.length || 0})
              </h2>
            </div>

            <main className="flex flex-col gap-8">
              {data?.length > 0 &&
                !Loading &&
                data.map((items, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl w-full overflow-x-auto p-4">
                    <div className="w-full flex flex-col gap-2">
                      <div className="flex md:flex-row flex-col md:justify-between md:items-center">
                        <div className="flex items-center gap-2">
                          {items.LongUrl && (
                            <>
                              {(() => {
                                let domain;
                                try {
                                  domain = new URL(items.LongUrl).hostname.replace("www.", "").trim();
                                } catch {
                                  domain = "trimy.me";
                                }
                                return (
                                  <>
                                    <Image
                                      src={`https://www.google.com/s2/favicons?sz=64&domain=${domain}`}
                                      className="w-[64px] h-[64px] md:mr-1"
                                      width={18}
                                      height={18}
                                      alt="favicon"
                                    />
                                    <h2 className="geist-semi text-2xl">{domain}</h2>
                                  </>
                                );
                              })()}
                            </>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-4 items-center">
                          <button
                            className="rounded-full bg-gray-200 flex items-center cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Link Info"
                            aria-label="Link Info"
                            onClick={() => {
                              setSelectedItem(items);
                              setinfoBox(true);
                            }}
                          >
                            <Image title="Link Info" src="/info.png" width={28} height={28} alt="info" />
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Copy Short URL"
                            aria-label="Copy Short URL"
                            onClick={() => handleCopy(items.fullShortUrl)}
                          >
                            <Image src="/copy.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="copy" />
                            Copy
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Edit URL"
                            aria-label="Edit URL"
                            data-testid="edit-link-btn"
                            onClick={() => {
                              setEditingItem(items);
                              setshowEditBox(true);
                            }}
                          >
                            <Image src="/edit.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="edit" />
                            Edit
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            onClick={() => setActiveModalShortName(items.LongUrl)}
                          >
                            <Image src="/qr.png" className="mr-1 border-1 border-gray-800" width={24} height={24} alt="qr" />
                            QR Code
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            onClick={() => handleDelete(items.ShortName)}
                          >
                            <Image src="/bin.png" className="mr-1" width={24} height={24} alt="delete" />
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="ml-2 flex flex-col gap-1 mt-4 md:mt-0">
                        <div className="flex items-center gap-2">
                          <Image src="/link.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="link" />
                          <h3 className="text-xl text-blue-700">
                            <Link className="underline-none hover:underline" href={items.fullShortUrl} target="_blank">
                              {items.fullShortUrl.replace("http://", " ")}
                            </Link>
                          </h3>
                        </div>
                        <h3 className="text-xl geist break-words">
                          <Link className="underline-none hover:underline" href={items.LongUrl} target="_blank">
                            {truncateUrl(items.LongUrl)}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    <div className="flex md:flex-row flex-col items-center gap-4 mt-8 md:mt-4 w-full justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative inline-block">
                          <button
                            className="p-2 rounded-sm bg-gray-800 text-white ml-2 flex items-center justify-center gap-1 cursor-pointer hover:bg-gray-600 transition-colors duration-300"
                            title="Click Data"
                            disabled={!isPremium}
                          >
                            <Link
                              href={`/user/${username}/analytics/${items.ShortName}?username=${username}`}
                              className="w-full h-full"
                            >
                              Click Data
                            </Link>
                          </button>
                          {!isPremium && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] cursor-not-allowed rounded-sm">
                              <Image
                                src="/lock.png"
                                width={20}
                                height={20}
                                alt="Locked"
                                onClick={!isPremium ? () => setshowUpgradeBox(true) : undefined}
                              />
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <Image src="/calendar.png" className="w-[18px] h-[18px]" width={18} height={18} alt="date" />
                          <p className="inter-semi">{items.time}</p>
                          <p className="inter-semi">{items.date}</p>
                        </div>
                      </div>
                      <div className="flex justify-center float-right">
                        <div className="flex items-center gap-2 bg-gray-600 hover:bg-green-700 transition-colors duration-300 text-white rounded-lg px-4 py-2 shadow-md cursor-pointer">
                          <p className="text-lg font-bold bree-bold">Clicks</p>
                          <span className="bg-white text-green-600 font-semibold px-2 rounded-full shadow-sm">
                            {items.clicks ?? 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </main>
          </div>

          {infoBox && selectedItem && (
            <div className="fixed w-full h-full inset-0 flex items-center justify-center z-50 bg-black/30">
              <div className="md:w-[500px] md:h-[70vh] w-full bg-white rounded-xl m-4 flex flex-col p-8 gap-4">
                <h2 className="text-2xl inter-semi underline">Link Details</h2>
                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">UTM Info</h2>
                  {hasUTM ? (
                    <div className="flex gap-2">
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Source</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.source)}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Medium</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.medium)}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Campaign</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.campaign)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full p-1 bg-gray-100 border-b border-green-400 text-gray-600">(Not Set)</div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Link Expiry Date</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {selectedItem?.expireAt ? <>{new Date(selectedItem.expireAt).toLocaleDateString()} 12:00 am</> : "(Not Set)"}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Max Clicks</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {selectedItem?.maxClicks ? <>{selectedItem.maxClicks}</> : "(Not Set)"}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Date of Creation</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {new Date(selectedItem.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <button
                  className="mt-2 w-[10vh] self-end cursor-pointer hover:bg-gray-600 transition-all bg-gray-800 text-white rounded-sm p-2"
                  onClick={() => setinfoBox(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {showEditBox && editingItem && (
            <div data-testid="edit-link-modal" className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50">
              <div className="w-[600px] h-[75vh] rounded-xl bg-white flex flex-col gap-6 p-6 overflow-y-auto">
                <h2 className="text-2xl bree-bold">Edit your Link</h2>
                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Short Name</h2>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="w-full border-b-2 border-green-400 py-1 px-2 outline-none rounded-t-[8px] bg-gray-100"
                      value={changeShortName ? newshortName : editingItem.ShortName || "Not Set"}
                      onChange={(e) => setnewshortName(e.target.value)}
                    />
                    {changeShortName === false && (
                      <button
                        className="w-[30%] p-2 rounded bg-gray-700 text-white hover:text-gray-500 cursor-pointer"
                        onClick={() => {
                          setnewshortName(editingItem.ShortName || "");
                          setChangeShortName(true);
                        }}
                      >
                        Change
                      </button>
                    )}
                  </div>
                  {showLenghtError && <p className="text-red-700 bg-gray-100 p-1">ShortName cannot be empty</p>}
                  {showConflictError && <p className="text-red-700 bg-gray-100 p-1">ShortName Already Exists</p>}
                </div>

                {!isPremium && (
                  <div className="bg-gray-50 text-red-600 p-1 mb-[-20px]">
                    Premium Package Required for these features 👇
                  </div>
                )}

                <div className="bg-gray-50 text-red-600 p-1 mb-[-20px]">
                  If you want to remove anything Click on Change button and in input field write <b>remove.</b>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">UTM Info</h2>
                  <div className="flex gap-2">
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Source</span>
                      <input
                        value={changeUtmSource ? utmnewSource : editingItem.utm?.source || "Not Set"}
                        disabled={!isPremium || !changeUtmSource}
                        onChange={(e) => setutmnewSource(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmSource === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewSource(editingItem.utm?.source || "");
                            setChangeUtmSource(true);
                          }}
                        >
                          {editingItem.utm?.source ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Medium</span>
                      <input
                        value={changeUtmMedium ? utmnewMedium : editingItem.utm?.medium || "Not Set"}
                        disabled={!isPremium || !changeUtmMedium}
                        onChange={(e) => setutmnewMedium(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmMedium === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewMedium(editingItem.utm?.medium || "");
                            setChangeUtmMedium(true);
                          }}
                        >
                          {editingItem.utm?.medium ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Campaign</span>
                      <input
                        value={changeUtmCampaign ? utmnewCampaign : editingItem.utm?.campaign || "Not Set"}
                        disabled={!isPremium || !changeUtmCampaign}
                        onChange={(e) => setutmnewCampaign(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmCampaign === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewCampaign(editingItem.utm?.campaign || "");
                            setChangeUtmCampaign(true);
                          }}
                        >
                          {editingItem.utm?.campaign ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Expiry Date</h2>
                  <div className="flex gap-2">
                    <input
                      type={changeExpireAt ? "date" : "text"}
                      disabled={!isPremium || !changeExpireAt}
                      value={changeExpireAt ? expireAt || "" : editingItem.expireAt ? new Date(editingItem.expireAt).toLocaleDateString() : "Not Set"}
                      onChange={(e) => setexpireAt(e.target.value)}
                      className="w-full bg-gray-100 p-2 rounded border"
                    />
                    {changeExpireAt === false && (
                      <button
                        className={`w-[30%] p-2 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-500 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        disabled={!isPremium}
                        onClick={() => {
                          if (!isPremium) return;
                          setexpireAt(editingItem.expireAt ? new Date(editingItem.expireAt).toISOString().slice(0, 10) : "");
                          setChangeExpireAt(true);
                        }}
                      >
                        {editingItem.expireAt ? "Change" : "Add"}
                      </button>
                    )}
                  </div>
                  {showexpiryDateError && <p className="text-red-800">Please select a expiry future date</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Max Clicks</h2>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      disabled={!isPremium || !changeMaxClicks}
                      value={changeMaxClicks ? newmaxClicks ?? "" : editingItem.maxClicks ?? "Not Set"}
                      onChange={(e) => setnewmaxClicks(Number(e.target.value))}
                      className="w-full bg-gray-100 p-2 rounded border"
                    />
                    {changeMaxClicks === false && (
                      <button
                        className={`w-[30%] p-2 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-500 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        disabled={!isPremium}
                        onClick={() => {
                          if (!isPremium) return;
                          setnewmaxClicks(editingItem.maxClicks ?? null);
                          setChangeMaxClicks(true);
                        }}
                      >
                        {editingItem.maxClicks ? "Change" : "Add"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    className="px-4 py-2 bg-gray-300 rounded cursor-pointer hover:text-gray-200 transition-all duration-300 ease-in-out"
                    onClick={handleEditCancel}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-4 py-2 rounded cursor-pointer transition-all duration-300 ease-in-out bg-green-600 text-white hover:text-green-300"
                    onClick={() => handleUpdate(editingItem._id, editingItem.ShortName)}
                    disabled={Loading}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {ActiveModalShortName && (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto">
              <div className="bg-white p-4 md:p-6 rounded-xl shadow-2xl max-w-sm w-80 md:w-full relative z-[1001] pointer-events-auto">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold mb-2 text-gray-800">QR Code</h2>
                  <div className="bg-gray-100 p-1 hover:bg-gray-50 transition-all duration-200 ease-in-out mb-4 md:mb-3 cursor-pointer rounded-full">
                    <X onClick={() => setActiveModalShortName("")} />
                  </div>
                </div>
                <QRCodeGenerator ShortName={ActiveModalShortName} />
                <div className="mt-4 flex justify-end gap-2"></div>
              </div>
            </div>
          )}

          {showDeleteConfirmation && (
            <div className="fixed inset-0 mx-auto md:w-full flex items-center justify-center z-[1000] bg-black/40 backdrop-blur-sm">
              <div className="md:w-[400px] w-[90%] p-6 rounded-md bg-white z-[1001]">
                <h2 className="poppins-bold text-xl">Confirm to Delete All Links</h2>
                <h3 className="poppins-semi text-sm mt-1">This can't be undone</h3>
                <div className="flex gap-4 float-right mt-4">
                  <button
                    className="bg-gray-100 poppins-semi p-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out hover:bg-gray-50"
                    onClick={() => setshowDeleteConfirmation(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="bg-red-200 poppins-semi p-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out hover:bg-red-100"
                    onClick={handleDeleteAll}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          )}

          {showPersonalDetails && personalDetails && (
            <div className="fixed inset-0 flex justify-center items-center z-[1000] bg-black/30 md:backdrop-blur-sm p-2 md:p-4">
              <div className="md:w-[40%] w-full bg-white p-8 rounded-2xl flex flex-col">
                <h2 className="bree-bold text-2xl md:text-4xl md:text-center">Your Personal Details</h2>
                <div className="flex flex-col gap-1 mt-6 md:mt-12 w-full">
                  <h2 className="text-xl poppins-semi">Your Username:</h2>
                  <div className="flex gap-2 w-full">
                    <input
                      className={`${changeUsername ? "bg-white border-1 border-black" : "bg-blue-100"} w-[60%] p-2 rounded-lg`}
                      value={changeUsername ? newUsername : personalDetails.Username}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, "");
                        setnewUsername(value);
                      }}
                      disabled={!changeUsername}
                      placeholder="Enter username (no spaces allowed)"
                    />
                    <button
                      className="bg-slate-700 hover:bg-slate-600 p-2 rounded-lg text-white w-[40%] cursor-pointer"
                      onClick={changeUsername ? changeUserName : () => setchangeUsername(true)}
                    >
                      {changeUsername ? "Update Now" : "Change"}
                    </button>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Registered Email:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.Email}</h3>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Account Type:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.isPremium ? "Premium" : "Basic"}</h3>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Account Creation Date:</h2>
                    <div className="flex bg-blue-100 items-center gap-1 p-2 rounded-lg">
                      <Image src="/calendar.png" className="w-[18px] h-[18px]" width={18} height={18} alt="calendar" />
                      <h3 className="bg-blue-100">
                        {new Date(personalDetails.createdAt).toLocaleDateString()}{" "}
                        {new Date(personalDetails.createdAt).toLocaleTimeString()}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Total Links Created:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.totalLinks}</h3>
                  </div>

                  <div className="flex justify-end mt-6">
                    <button
                      className="p-3 bg-gray-900 hover:bg-gray-700 text-white rounded-md cursor-pointer"
                      onClick={() => setshowPersonalDetails(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <ToastContainer className="pt-16" />
      <Logout
        username={username}
        setshowDeleteConfirmation={setshowDeleteConfirmation}
        setshowPersonalDetails={setshowPersonalDetails}
      />
      <AuthWrapper username={username} />

      <Head>
        <title>Control Room - Trimify</title>
        <meta
          name="description"
          content="Create custom links, build campaign tracking, and manage link security."
        />
      </Head>

      <div className="min-h-[calc(100vh-64px)] w-full bg-halftone-warm p-3 sm:p-6 select-none">
        <div className="max-w-6xl mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-5 sm:p-8 md:p-10 flex flex-col gap-8">
          {/* Dashboard Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-3 border-black">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FACC15] text-black font-bungee text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-1deg] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>COMMAND CENTER</span>
              </div>
              <h1 className="font-bungee text-2xl sm:text-4xl text-black tracking-tight drop-shadow-[2px_2px_0px_#FACC15]">
                TRIMIFY CONTROL ROOM
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bungee text-xs uppercase px-3 py-1.5 bg-black text-white border-2 border-black shadow-[2px_2px_0px_#EF4444]">
                USER: @{username}
              </span>
              {isPremium && (
                <span className="font-bungee text-xs uppercase px-3 py-1.5 bg-[#EF4444] text-white border-2 border-black shadow-[2px_2px_0px_#000] animate-wiggle">
                  PRO MEMBER
                </span>
              )}
            </div>
          </div>

          {/* ================= LINK CREATOR FORM ================= */}
          <div className="p-5 sm:p-6 bg-[#FFFBEB] border-3 border-black shadow-[5px_5px_0px_#000] flex flex-col gap-4">
            <h2 className="font-bungee text-lg sm:text-xl text-black flex items-center gap-2">
              <span>CREATE NEW SHORT LINK</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
              {/* Long URL Input */}
              <div className="md:col-span-6">
                <input
                  aria-label="Enter the long URL"
                  type="url"
                  autoComplete="on"
                  autoFocus
                  className="w-full p-3.5 bg-white border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                  placeholder="Paste long URL (e.g. https://my-site.com)"
                  value={LongUrl}
                  onChange={(e) => setLongUrl(e.target.value)}
                />
              </div>

              {/* Short Name Input */}
              <div className="md:col-span-3">
                <input
                  aria-label="Enter the Short Name"
                  name="Enter the Name"
                  type="text"
                  autoComplete="off"
                  className="w-full p-3.5 bg-white border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                  placeholder="Write short Name"
                  value={ShortName}
                  onChange={(e) => setShortName(e.target.value)}
                />
              </div>

              {/* More Options / Locked Pro Toggles */}
              <div className="md:col-span-3 relative flex gap-2">
                <button
                  type="button"
                  disabled={!isPremium}
                  className={`flex-1 brutal-btn bg-white hover:bg-[#FFFDF0] text-black py-3 px-3 font-bungee text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
                    !isPremium ? "opacity-75" : ""
                  }`}
                  onClick={handleMoreFeatures}
                >
                  <span>MORE OPTIONS</span>
                  <span className="text-xs">{showMoreFeature ? "▲" : "▼"}</span>
                </button>

                {!isPremium && (
                  <div
                    onClick={() => setshowUpgradeBox(true)}
                    className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 backdrop-blur-xs border-2 border-black font-bungee text-xs text-black cursor-pointer shadow-[2px_2px_0px_#000]"
                  >
                    <Lock className="w-4 h-4 mr-1 text-[#EF4444]" />
                    <span>UNLOCK PRO</span>
                  </div>
                )}

                {/* More Options Dropdown */}
                {showMoreFeature && (
                  <ul className="absolute top-full mt-2 left-0 right-0 z-30 bg-white border-3 border-black shadow-[5px_5px_0px_#000] p-1.5 flex flex-col gap-1 animate-slideDown">
                    <li>
                      <button
                        type="button"
                        className="w-full text-left p-2 font-space text-xs font-bold text-black hover:bg-[#FEF3C7] cursor-pointer"
                        onClick={() => {
                          setaddUTMTracking(!addUTMTracking);
                          setshowMoreFeature(false);
                        }}
                      >
                        🎯 Add UTM Campaign
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="w-full text-left p-2 font-space text-xs font-bold text-black hover:bg-[#FEF3C7] cursor-pointer"
                        onClick={() => {
                          setshowLinkRules(!showLinkRules);
                          setshowMoreFeature(false);
                        }}
                      >
                        ⏱️ Expiry & Click Limits
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="w-full text-left p-2 font-space text-xs font-bold text-black hover:bg-[#FEF3C7] cursor-pointer"
                        onClick={() => {
                          setshowPasswordBox(!showPasswordBox);
                          setshowMoreFeature(false);
                        }}
                      >
                        🔒 Password Protection
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </div>

            {/* Active Rules Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {expiryConfirmed && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#22C55E] text-black border-2 border-black font-space text-xs font-bold shadow-[2px_2px_0px_#000]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Expiry rule set</span>
                  <button
                    type="button"
                    onClick={handleRemoveRules}
                    className="ml-1 px-1.5 bg-black text-white hover:bg-[#DC2626] text-[10px] uppercase font-bungee"
                  >
                    Remove
                  </button>
                </div>
              )}

              {passwordConfirmed && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FACC15] text-black border-2 border-black font-space text-xs font-bold shadow-[2px_2px_0px_#000]">
                  <Lock className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Password protected</span>
                  <button
                    type="button"
                    onClick={handleRemovePassword}
                    className="ml-1 px-1.5 bg-black text-white hover:bg-[#DC2626] text-[10px] uppercase font-bungee"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* UTM Tracking Fields */}
            {addUTMTracking && (
              <div className="p-4 bg-white border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col gap-3">
                <span className="font-bungee text-xs text-black uppercase">
                  UTM CAMPAIGN BUILDER
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-start">
                  <div className="relative">
                    <input
                      placeholder="UTM Source"
                      value={utmSource}
                      onChange={(e) => setutmSource(e.target.value)}
                      className="w-full p-2.5 pr-8 bg-[#FFFDF0] border-2 border-black text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => setshowSources((prev) => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-black cursor-pointer"
                      aria-label="Toggle UTM sources"
                    >
                      ▼
                    </button>
                    {showSources && (
                      <ul className="absolute z-20 left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                        {utmSources.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 text-xs font-bold hover:bg-[#FEF3C7] cursor-pointer"
                            onClick={() => {
                              setutmSource(item);
                              setshowSources(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      placeholder="UTM Medium"
                      value={utmMedium}
                      onChange={(e) => setutmMedium(e.target.value)}
                      className="w-full p-2.5 pr-8 bg-[#FFFDF0] border-2 border-black text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => setshowMediums((prev) => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-black cursor-pointer"
                      aria-label="Toggle UTM mediums"
                    >
                      ▼
                    </button>
                    {showMediums && (
                      <ul className="absolute z-20 left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-white border-2 border-black shadow-[3px_3px_0px_#000]">
                        {utmMediums.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 text-xs font-bold hover:bg-[#FEF3C7] cursor-pointer"
                            onClick={() => {
                              setutmMedium(item);
                              setshowMediums(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      placeholder="UTM Campaign"
                      value={utmCampaign}
                      onChange={(e) => setutmCampaign(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFDF0] border-2 border-black text-xs font-bold"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={GenerateUrl}
                    disabled={Loading}
                    className="brutal-btn brutal-btn-yellow py-2.5 px-4 font-bungee text-xs tracking-wider cursor-pointer disabled:opacity-50"
                  >
                    {Loading ? "CREATING..." : "ADD TRACKING ⚡"}
                  </button>
                </div>
              </div>
            )}

            {/* Create Button */}
            {!addUTMTracking && (
              <button
                onClick={GenerateUrl}
                disabled={Loading}
                className="w-full sm:w-auto self-end brutal-btn brutal-btn-yellow py-3.5 px-8 font-bungee text-sm tracking-wider cursor-pointer disabled:opacity-50"
              >
                <span>{Loading ? "CREATING..." : "CREATE SHORT LINK NOW ⚡"}</span>
              </button>
            )}
          </div>

          {/* ================= MODAL: LINK RULES ================= */}
          {showLinkRules && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
              <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-5 animate-slideDown">
                <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                  <h3 className="font-bungee text-lg text-black">LINK EXPIRY RULES</h3>
                  <button
                    onClick={() => setshowLinkRules(false)}
                    className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                  >
                    <X className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>

                <div className="space-y-3 font-space text-xs sm:text-sm font-bold">
                  <div>
                    <label className="block font-bungee text-xs uppercase mb-1">
                      Expiry Date:
                    </label>
                    <input
                      type="date"
                      onChange={(e) => setexpiryDate(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFDF0] border-2 border-black font-bold"
                    />
                    <p className="text-[11px] text-black/60 mt-1">
                      Link expires automatically at 12:00 AM on selected date.
                    </p>
                    {showDateError && (
                      <p className="text-[#DC2626] text-xs font-bold mt-1">
                        Please select a future date.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bungee text-xs uppercase mb-1">
                      Max Clicks (Optional):
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 50"
                      value={maxClick}
                      onChange={(e) => setmaxClick(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFDF0] border-2 border-black font-bold"
                    />
                    {showMaxNumberError && (
                      <p className="text-[#DC2626] text-xs font-bold mt-1">
                        Must be a positive number.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => {
                      setshowLinkRules(false);
                      setshowDateError(false);
                      setshowMaxNumberError(false);
                    }}
                    className="brutal-btn bg-white px-4 py-2 font-bungee text-xs"
                  >
                    CANCEL
                  </button>
                  <button
                    onClick={handleDone}
                    className="brutal-btn brutal-btn-yellow px-5 py-2 font-bungee text-xs"
                  >
                    APPLY RULES
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= MODAL: PASSWORD PROTECTION ================= */}
          {showPasswordBox && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
              <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-5 animate-slideDown">
                <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                  <h3 className="font-bungee text-lg text-black">LINK PASSWORD</h3>
                  <button
                    onClick={() => setshowPasswordBox(false)}
                    className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                  >
                    <X className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>

                <div className="space-y-3 font-space text-xs sm:text-sm font-bold">
                  <div>
                    <label className="block font-bungee text-xs uppercase mb-1">
                      Set Password:
                    </label>
                    <input
                      type="password"
                      placeholder="Min 6 characters"
                      value={password}
                      onChange={(e) => setpassword(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFDF0] border-2 border-black font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bungee text-xs uppercase mb-1">
                      Confirm Password:
                    </label>
                    <input
                      type="password"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setconfirmPassword(e.target.value)}
                      className="w-full p-2.5 bg-[#FFFDF0] border-2 border-black font-bold"
                    />
                  </div>
                  {showPasswordError && (
                    <p className="text-[#DC2626] text-xs font-bold">
                      {showPasswordError}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => {
                      setshowPasswordBox(false);
                      setshowPasswordError("");
                      setpassword("");
                      setconfirmPassword("");
                    }}
                    className="brutal-btn bg-white px-4 py-2 font-bungee text-xs"
                  >
                    CANCEL
                  </button>
                  <button
                    onClick={handlePassword}
                    className="brutal-btn brutal-btn-yellow px-5 py-2 font-bungee text-xs"
                  >
                    SAVE PASSWORD
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= URLS LIST ================= */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bungee text-xl sm:text-2xl text-black">
                YOUR MANAGED LINKS ({data?.length || 0})
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {data?.length > 0 &&
                data.map((items, index) => {
                  let domain = "trimy.me";
                  try {
                    domain = new URL(items.LongUrl).hostname.replace("www.", "").trim();
                  } catch {}

                  if (isClassic) {
    return (
      <>
        <ToastContainer className={"pt-12"} />
        <Logout
          username={username}
          setshowDeleteConfirmation={setshowDeleteConfirmation}
          setshowPersonalDetails={setshowPersonalDetails}
        />
        <AuthWrapper username={username} />

        <Head>
          <title>User Dashboard - Trimify</title>
          <meta
            name="description"
            content="A separate dashboard provided by TRIMIFY to its logged user in which they can create custom links and manage them"
          />
        </Head>

        <div
          className="hero flex flex-col items-center md:p-4 text-gray-800"
          style={{ minHeight: "calc(100vh - 63px)", height: "full" }}
        >
          <div className="md:my-2 bg-gray-100 mx-auto max-w-[210vh] w-full min-h-[60vh] rounded-xl flex flex-col gap-3 z-10 p-6 md:rounded-2xl">
            <h2 className="text-4xl md:text-5xl text-center mt-2 bree-bold">
              Trimify Control Room
            </h2>
            <div className="w-full gap-2 flex flex-col justify-between mt-6 md:mt-8 relative">
              <h2 className="text-gray-800 text-xl md:text-2xl poppins-bold">
                Create New Short Link
              </h2>
              <div className="flex flex-col md:flex-row gap-2 w-full">
                <input
                  aria-label="Enter the long URL"
                  name="Enter the long URL"
                  type="url"
                  title="Enter the long url"
                  autoComplete="on"
                  autoFocus
                  className="w-full focus:ring-1 focus:ring-gray-400 flex-grow bg-white p-4 rounded-[4px] outline-none text-gray-700"
                  placeholder="Paste Long Url"
                  value={LongUrl}
                  onChange={(e) => setLongUrl(e.target.value)}
                />
                <input
                  aria-label="Enter the Short Name"
                  name="Enter the Name"
                  type="text"
                  title="Enter the Short Name"
                  autoComplete="on"
                  className="md:w-[30%] focus:ring-1 focus:ring-gray-400 flex-grow bg-white p-4 rounded-[4px] outline-none text-gray-700"
                  placeholder="Write short Name"
                  onChange={(e) => setShortName(e.target.value)}
                  value={ShortName}
                />

                <div className="relative md:w-[280px]">
                  <button
                    className="relative w-full h-full bg-white text-black rounded-[2px] flex justify-center items-center p-1 gap-1 poppins-semi cursor-pointer"
                    onClick={handleMoreFeatures}
                    disabled={!isPremium}
                  >
                    More Options
                    <span className="transition-all duration-300 ease-in-out">
                      <Image
                        src={showMoreFeature ? "/up.png" : "/down.png"}
                        width={showMoreFeature ? 24 : 28}
                        height={showMoreFeature ? 24 : 28}
                        alt="toggle"
                      />
                    </span>
                  </button>

                  {!isPremium && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] cursor-not-allowed rounded-[2px]">
                      <Image src="/lock.png" width={28} height={28} alt="Locked" onClick={() => setshowUpgradeBox(true)} />
                    </div>
                  )}

                  {showMoreFeature && (
                    <ul className="absolute z-20 bg-white border border-green-400 rounded-b-md shadow-md w-[150px]">
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setaddUTMTracking(!addUTMTracking);
                          setshowMoreFeature(false);
                        }}
                      >
                        ADD UTM
                      </li>
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setshowLinkRules(!showLinkRules);
                          setshowMoreFeature(false);
                        }}
                      >
                        Expiry Rules
                      </li>
                      <li
                        className="p-2 hover:bg-green-100 cursor-pointer"
                        onClick={() => {
                          setshowPasswordBox(!showPasswordBox);
                          setshowMoreFeature(false);
                        }}
                      >
                        Add Password
                      </li>
                    </ul>
                  )}
                  {showUpgradeBox && <Upgrade2premium setshowUpgradeBox={setshowUpgradeBox} />}
                </div>
                {!addUTMTracking && (
                  <button
                    className="md:ml-2 p-2 md:w-[20%] rounded-[8px] cursor-pointer bg-gray-800 text-white hover:bg-gray-700 text-sm md:text-base"
                    title="Count Clicks on URL"
                    aria-label="Count Clicks on URL"
                    name="Click Counter"
                    onClick={GenerateUrl}
                  >
                    {Editing ? "Save Now" : "Create Now"}
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-4 flex-col md:flex-row mt-2 md:items-center">
              {expiryConfirmed && (
                <div className="flex items-center gap-1 text-green-600 text-xl poppins-semi mt-1">
                  <span>✔</span>
                  <span>Expiry Rules applied</span>
                  <button
                    className="border-b-2 border-red-600 text-black bg-white rounded-sm px-1 ml-2 cursor-pointer hover:bg-red-300 transition-all ease-in-out duration-300"
                    onClick={handleRemoveRules}
                  >
                    Remove
                  </button>
                </div>
              )}
              {passwordConfirmed && (
                <div className="flex items-center gap-1 text-green-600 text-xl poppins-semi mt-1">
                  <span>✔</span>
                  <span>Password Protection Applied</span>
                  <button
                    className="border-b-2 border-red-600 text-black bg-white rounded-sm px-1 ml-2 cursor-pointer hover:bg-red-300 transition-all ease-in-out duration-300"
                    onClick={handleRemovePassword}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {addUTMTracking && (
              <div className="flex flex-col flex-wrap gap-2 h-auto">
                <h2 className="inter-semi text-xl">ADD UTM Tracking</h2>
                <div className="flex flex-wrap gap-4">
                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Source"
                      className="w-full border-b-3 border-green-300 bg-white p-4 pr-12 rounded-t-[12px] outline-none text-gray-700"
                      type="text"
                      value={utmSource}
                      onChange={(e) => setutmSource(e.target.value)}
                    />
                    <Image
                      onClick={() => setshowSources((prev) => !prev)}
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                    {showSources && (
                      <ul className="absolute z-10 w-full bg-white border border-green-400 rounded-b-md shadow-md">
                        {utmSources.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 hover:bg-green-100 cursor-pointer"
                            onClick={() => {
                              setutmSource(item);
                              setshowSources(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Medium"
                      className="w-full bg-white p-4 rounded-t-[12px] border-b-3 border-green-300 outline-none text-gray-700"
                      type="text"
                      value={utmMedium}
                      onChange={(e) => setutmMedium(e.target.value)}
                    />
                    <Image
                      onClick={() => setshowMediums((prev) => !prev)}
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                    {showMediums && (
                      <ul className="absolute z-10 w-full bg-white border border-green-400 rounded-b-md shadow-md">
                        {utmMediums.map((item, index) => (
                          <li
                            key={index}
                            className="p-2 hover:bg-green-100 cursor-pointer"
                            onClick={() => {
                              setutmMedium(item);
                              setshowMediums(false);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative flex-grow">
                    <input
                      placeholder="UTM Campaign"
                      className="w-full bg-white p-4 rounded-t-[12px] border-b-3 border-green-300 outline-none text-gray-700"
                      type="text"
                      value={utmCampaign}
                      onChange={(e) => setutmCampaign(e.target.value)}
                    />
                    <Image
                      src="/down.png"
                      width={24}
                      height={24}
                      alt="dropdown"
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    />
                  </div>

                  <button className="bg-gray-800 text-white p-4 rounded-[8px] cursor-pointer" onClick={GenerateUrl}>
                    Add Tracking
                  </button>
                </div>
              </div>
            )}

            {showLinkRules && (
              <div className="inset-1 z-10 fixed backdrop-blur-sm border-b border-1 border-green-400 flex items-center justify-center">
                <div className="bg-white md:min-h-[60vh] rounded-xl p-4 md:min-w-[70vh] flex flex-col gap-10">
                  <h2 className="inter-semi text-2xl pt-2">Link Expiry Rules</h2>
                  <div className="flex flex-col gap-4 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Select Expiry Date:</h3>
                    <input type="date" className="outline-none" required={true} onChange={(e) => setexpiryDate(e.target.value)} />
                  </div>
                  <p className="mt-[-33px] text-red-900">The Link will expire on 12AM night</p>
                  {showDateError && <p className="text-red-800 mt-[-30px] poppins-semi">Please select a future expiry date.</p>}

                  <div className="flex flex-col gap-4 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Maximum Number of Clicks:</h3>
                    <input
                      type="number"
                      className="outline-none"
                      placeholder="e.g : 10 (Optional)"
                      onChange={(e) => setmaxClick(e.target.value)}
                    />
                  </div>
                  {showMaxNumberError && <p className="text-red-800 mt-[-30px] poppins-semi">Number must be above 0</p>}

                  <div className="flex gap-4 justify-end md:mt-12">
                    <button
                      className="cursor-pointer bg-red-300 p-2 rounded-md hover:bg-red-200 transition-all ease-in-out duration-200"
                      onClick={() => {
                        setshowLinkRules(false);
                        setshowDateError(false);
                        setshowMaxNumberError(false);
                      }}
                    >
                      Close
                    </button>
                    <button
                      className="cursor-pointer bg-green-300 p-2 rounded-md hover:bg-green-200 transition-all ease-in-out duration-200"
                      onClick={handleDone}
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showPasswordBox && (
              <div className="inset-1 z-10 fixed backdrop-blur-sm border-b border-1 border-green-400 flex items-center justify-center">
                <div className="bg-white md:min-h-[60vh] rounded-xl p-4 md:min-w-[70vh] flex flex-col gap-10">
                  <h2 className="inter-semi text-2xl pt-2">Add Password Protection 🔒</h2>
                  <div className="flex flex-col gap-2 border-b-2 border-green-400">
                    <h3 className="poppins-bold text-lg">Enter Password:</h3>
                    <input
                      type="password"
                      className="outline-none bg-gray-50 p-2 rounded-t-[8px]"
                      value={password}
                      placeholder="Write Password Here"
                      required={true}
                      onChange={(e) => setpassword(e.target.value)}
                    />
                  </div>
                  <p className="mt-[-33px] text-red-900">The Link password can't be changed</p>
                  {showPasswordError && <p className="text-red-800 mt-[-30px] poppins-semi">{showPasswordError}</p>}

                  <div className="flex flex-col gap-2 border-b-2 border-green-400 mt-[-10px]">
                    <h3 className="poppins-bold text-lg">Confirm Password:</h3>
                    <input
                      type="password"
                      className="outline-none bg-gray-50 p-2 rounded-t-[8px]"
                      value={confirmPassword}
                      placeholder="Re-enter Password Here"
                      onChange={(e) => setconfirmPassword(e.target.value)}
                    />
                  </div>

                  <div className="flex gap-4 justify-end md:mt-12">
                    <button
                      className="cursor-pointer bg-red-300 p-2 rounded-md hover:bg-red-200 transition-all ease-in-out duration-200"
                      onClick={() => {
                        setshowPasswordBox(false);
                        setshowPasswordError("");
                        setpassword("");
                        setconfirmPassword("");
                      }}
                    >
                      Close
                    </button>
                    <button
                      className="cursor-pointer bg-green-300 p-2 rounded-md hover:bg-green-200 transition-all ease-in-out duration-200"
                      onClick={handlePassword}
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center px-2 mt-4">
              <h2 className="font-bold text-xl md:text-2xl mt-1 text-start">
                Your URLs ({data.length || 0})
              </h2>
            </div>

            <main className="flex flex-col gap-8">
              {data?.length > 0 &&
                !Loading &&
                data.map((items, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl w-full overflow-x-auto p-4">
                    <div className="w-full flex flex-col gap-2">
                      <div className="flex md:flex-row flex-col md:justify-between md:items-center">
                        <div className="flex items-center gap-2">
                          {items.LongUrl && (
                            <>
                              {(() => {
                                let domain;
                                try {
                                  domain = new URL(items.LongUrl).hostname.replace("www.", "").trim();
                                } catch {
                                  domain = "trimy.me";
                                }
                                return (
                                  <>
                                    <Image
                                      src={`https://www.google.com/s2/favicons?sz=64&domain=${domain}`}
                                      className="w-[64px] h-[64px] md:mr-1"
                                      width={18}
                                      height={18}
                                      alt="favicon"
                                    />
                                    <h2 className="geist-semi text-2xl">{domain}</h2>
                                  </>
                                );
                              })()}
                            </>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-4 items-center">
                          <button
                            className="rounded-full bg-gray-200 flex items-center cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Link Info"
                            aria-label="Link Info"
                            onClick={() => {
                              setSelectedItem(items);
                              setinfoBox(true);
                            }}
                          >
                            <Image title="Link Info" src="/info.png" width={28} height={28} alt="info" />
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Copy Short URL"
                            aria-label="Copy Short URL"
                            onClick={() => handleCopy(items.fullShortUrl)}
                          >
                            <Image src="/copy.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="copy" />
                            Copy
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            title="Edit URL"
                            aria-label="Edit URL"
                            data-testid="edit-link-btn"
                            onClick={() => {
                              setEditingItem(items);
                              setshowEditBox(true);
                            }}
                          >
                            <Image src="/edit.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="edit" />
                            Edit
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            onClick={() => setActiveModalShortName(items.LongUrl)}
                          >
                            <Image src="/qr.png" className="mr-1 border-1 border-gray-800" width={24} height={24} alt="qr" />
                            QR Code
                          </button>

                          <button
                            className="p-1 bg-gray-200 flex items-center rounded-sm cursor-pointer hover:bg-gray-100 poppins-semi duration-300 transition-all ease-in-out"
                            onClick={() => handleDelete(items.ShortName)}
                          >
                            <Image src="/bin.png" className="mr-1" width={24} height={24} alt="delete" />
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="ml-2 flex flex-col gap-1 mt-4 md:mt-0">
                        <div className="flex items-center gap-2">
                          <Image src="/link.png" className="w-[18px] h-[18px] mr-1" width={18} height={18} alt="link" />
                          <h3 className="text-xl text-blue-700">
                            <Link className="underline-none hover:underline" href={items.fullShortUrl} target="_blank">
                              {items.fullShortUrl.replace("http://", " ")}
                            </Link>
                          </h3>
                        </div>
                        <h3 className="text-xl geist break-words">
                          <Link className="underline-none hover:underline" href={items.LongUrl} target="_blank">
                            {truncateUrl(items.LongUrl)}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    <div className="flex md:flex-row flex-col items-center gap-4 mt-8 md:mt-4 w-full justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative inline-block">
                          <button
                            className="p-2 rounded-sm bg-gray-800 text-white ml-2 flex items-center justify-center gap-1 cursor-pointer hover:bg-gray-600 transition-colors duration-300"
                            title="Click Data"
                            disabled={!isPremium}
                          >
                            <Link
                              href={`/user/${username}/analytics/${items.ShortName}?username=${username}`}
                              className="w-full h-full"
                            >
                              Click Data
                            </Link>
                          </button>
                          {!isPremium && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px] cursor-not-allowed rounded-sm">
                              <Image
                                src="/lock.png"
                                width={20}
                                height={20}
                                alt="Locked"
                                onClick={!isPremium ? () => setshowUpgradeBox(true) : undefined}
                              />
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <Image src="/calendar.png" className="w-[18px] h-[18px]" width={18} height={18} alt="date" />
                          <p className="inter-semi">{items.time}</p>
                          <p className="inter-semi">{items.date}</p>
                        </div>
                      </div>
                      <div className="flex justify-center float-right">
                        <div className="flex items-center gap-2 bg-gray-600 hover:bg-green-700 transition-colors duration-300 text-white rounded-lg px-4 py-2 shadow-md cursor-pointer">
                          <p className="text-lg font-bold bree-bold">Clicks</p>
                          <span className="bg-white text-green-600 font-semibold px-2 rounded-full shadow-sm">
                            {items.clicks ?? 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </main>
          </div>

          {infoBox && selectedItem && (
            <div className="fixed w-full h-full inset-0 flex items-center justify-center z-50 bg-black/30">
              <div className="md:w-[500px] md:h-[70vh] w-full bg-white rounded-xl m-4 flex flex-col p-8 gap-4">
                <h2 className="text-2xl inter-semi underline">Link Details</h2>
                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">UTM Info</h2>
                  {hasUTM ? (
                    <div className="flex gap-2">
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Source</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.source)}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Medium</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.medium)}
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-gray-600">Campaign</span>
                        <div className="p-1 bg-gray-100 border-b border-green-400 truncate">
                          {renderUTMValue(selectedItem.utm?.campaign)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full p-1 bg-gray-100 border-b border-green-400 text-gray-600">(Not Set)</div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Link Expiry Date</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {selectedItem?.expireAt ? <>{new Date(selectedItem.expireAt).toLocaleDateString()} 12:00 am</> : "(Not Set)"}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Max Clicks</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {selectedItem?.maxClicks ? <>{selectedItem.maxClicks}</> : "(Not Set)"}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="poppins-bold text-xl">Date of Creation</h2>
                  <div className="w-full p-1 bg-gray-100 border-b border-green-400">
                    {new Date(selectedItem.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <button
                  className="mt-2 w-[10vh] self-end cursor-pointer hover:bg-gray-600 transition-all bg-gray-800 text-white rounded-sm p-2"
                  onClick={() => setinfoBox(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {showEditBox && editingItem && (
            <div data-testid="edit-link-modal" className="fixed inset-0 backdrop-blur-xs flex justify-center items-center z-50">
              <div className="w-[600px] h-[75vh] rounded-xl bg-white flex flex-col gap-6 p-6 overflow-y-auto">
                <h2 className="text-2xl bree-bold">Edit your Link</h2>
                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Short Name</h2>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="w-full border-b-2 border-green-400 py-1 px-2 outline-none rounded-t-[8px] bg-gray-100"
                      value={changeShortName ? newshortName : editingItem.ShortName || "Not Set"}
                      onChange={(e) => setnewshortName(e.target.value)}
                    />
                    {changeShortName === false && (
                      <button
                        className="w-[30%] p-2 rounded bg-gray-700 text-white hover:text-gray-500 cursor-pointer"
                        onClick={() => {
                          setnewshortName(editingItem.ShortName || "");
                          setChangeShortName(true);
                        }}
                      >
                        Change
                      </button>
                    )}
                  </div>
                  {showLenghtError && <p className="text-red-700 bg-gray-100 p-1">ShortName cannot be empty</p>}
                  {showConflictError && <p className="text-red-700 bg-gray-100 p-1">ShortName Already Exists</p>}
                </div>

                {!isPremium && (
                  <div className="bg-gray-50 text-red-600 p-1 mb-[-20px]">
                    Premium Package Required for these features 👇
                  </div>
                )}

                <div className="bg-gray-50 text-red-600 p-1 mb-[-20px]">
                  If you want to remove anything Click on Change button and in input field write <b>remove.</b>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">UTM Info</h2>
                  <div className="flex gap-2">
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Source</span>
                      <input
                        value={changeUtmSource ? utmnewSource : editingItem.utm?.source || "Not Set"}
                        disabled={!isPremium || !changeUtmSource}
                        onChange={(e) => setutmnewSource(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmSource === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewSource(editingItem.utm?.source || "");
                            setChangeUtmSource(true);
                          }}
                        >
                          {editingItem.utm?.source ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Medium</span>
                      <input
                        value={changeUtmMedium ? utmnewMedium : editingItem.utm?.medium || "Not Set"}
                        disabled={!isPremium || !changeUtmMedium}
                        onChange={(e) => setutmnewMedium(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmMedium === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewMedium(editingItem.utm?.medium || "");
                            setChangeUtmMedium(true);
                          }}
                        >
                          {editingItem.utm?.medium ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col gap-1 w-[30%]">
                      <span className="text-xs text-gray-600">Campaign</span>
                      <input
                        value={changeUtmCampaign ? utmnewCampaign : editingItem.utm?.campaign || "Not Set"}
                        disabled={!isPremium || !changeUtmCampaign}
                        onChange={(e) => setutmnewCampaign(e.target.value)}
                        className="p-1 bg-gray-100 border-b border-green-400 rounded"
                      />
                      {changeUtmCampaign === false && (
                        <button
                          className={`mt-1 px-2 py-1 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-200 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                          disabled={!isPremium}
                          onClick={() => {
                            if (!isPremium) return;
                            setutmnewCampaign(editingItem.utm?.campaign || "");
                            setChangeUtmCampaign(true);
                          }}
                        >
                          {editingItem.utm?.campaign ? "Change" : "Add"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Expiry Date</h2>
                  <div className="flex gap-2">
                    <input
                      type={changeExpireAt ? "date" : "text"}
                      disabled={!isPremium || !changeExpireAt}
                      value={changeExpireAt ? expireAt || "" : editingItem.expireAt ? new Date(editingItem.expireAt).toLocaleDateString() : "Not Set"}
                      onChange={(e) => setexpireAt(e.target.value)}
                      className="w-full bg-gray-100 p-2 rounded border"
                    />
                    {changeExpireAt === false && (
                      <button
                        className={`w-[30%] p-2 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-500 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        disabled={!isPremium}
                        onClick={() => {
                          if (!isPremium) return;
                          setexpireAt(editingItem.expireAt ? new Date(editingItem.expireAt).toISOString().slice(0, 10) : "");
                          setChangeExpireAt(true);
                        }}
                      >
                        {editingItem.expireAt ? "Change" : "Add"}
                      </button>
                    )}
                  </div>
                  {showexpiryDateError && <p className="text-red-800">Please select a expiry future date</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-lg inter-bold">Max Clicks</h2>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      disabled={!isPremium || !changeMaxClicks}
                      value={changeMaxClicks ? newmaxClicks ?? "" : editingItem.maxClicks ?? "Not Set"}
                      onChange={(e) => setnewmaxClicks(Number(e.target.value))}
                      className="w-full bg-gray-100 p-2 rounded border"
                    />
                    {changeMaxClicks === false && (
                      <button
                        className={`w-[30%] p-2 rounded ${isPremium ? "bg-gray-700 text-white hover:text-gray-500 cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        disabled={!isPremium}
                        onClick={() => {
                          if (!isPremium) return;
                          setnewmaxClicks(editingItem.maxClicks ?? null);
                          setChangeMaxClicks(true);
                        }}
                      >
                        {editingItem.maxClicks ? "Change" : "Add"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    className="px-4 py-2 bg-gray-300 rounded cursor-pointer hover:text-gray-200 transition-all duration-300 ease-in-out"
                    onClick={handleEditCancel}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-4 py-2 rounded cursor-pointer transition-all duration-300 ease-in-out bg-green-600 text-white hover:text-green-300"
                    onClick={() => handleUpdate(editingItem._id, editingItem.ShortName)}
                    disabled={Loading}
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {ActiveModalShortName && (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto">
              <div className="bg-white p-4 md:p-6 rounded-xl shadow-2xl max-w-sm w-80 md:w-full relative z-[1001] pointer-events-auto">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold mb-2 text-gray-800">QR Code</h2>
                  <div className="bg-gray-100 p-1 hover:bg-gray-50 transition-all duration-200 ease-in-out mb-4 md:mb-3 cursor-pointer rounded-full">
                    <X onClick={() => setActiveModalShortName("")} />
                  </div>
                </div>
                <QRCodeGenerator ShortName={ActiveModalShortName} />
                <div className="mt-4 flex justify-end gap-2"></div>
              </div>
            </div>
          )}

          {showDeleteConfirmation && (
            <div className="fixed inset-0 mx-auto md:w-full flex items-center justify-center z-[1000] bg-black/40 backdrop-blur-sm">
              <div className="md:w-[400px] w-[90%] p-6 rounded-md bg-white z-[1001]">
                <h2 className="poppins-bold text-xl">Confirm to Delete All Links</h2>
                <h3 className="poppins-semi text-sm mt-1">This can't be undone</h3>
                <div className="flex gap-4 float-right mt-4">
                  <button
                    className="bg-gray-100 poppins-semi p-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out hover:bg-gray-50"
                    onClick={() => setshowDeleteConfirmation(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="bg-red-200 poppins-semi p-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out hover:bg-red-100"
                    onClick={handleDeleteAll}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          )}

          {showPersonalDetails && personalDetails && (
            <div className="fixed inset-0 flex justify-center items-center z-[1000] bg-black/30 md:backdrop-blur-sm p-2 md:p-4">
              <div className="md:w-[40%] w-full bg-white p-8 rounded-2xl flex flex-col">
                <h2 className="bree-bold text-2xl md:text-4xl md:text-center">Your Personal Details</h2>
                <div className="flex flex-col gap-1 mt-6 md:mt-12 w-full">
                  <h2 className="text-xl poppins-semi">Your Username:</h2>
                  <div className="flex gap-2 w-full">
                    <input
                      className={`${changeUsername ? "bg-white border-1 border-black" : "bg-blue-100"} w-[60%] p-2 rounded-lg`}
                      value={changeUsername ? newUsername : personalDetails.Username}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, "");
                        setnewUsername(value);
                      }}
                      disabled={!changeUsername}
                      placeholder="Enter username (no spaces allowed)"
                    />
                    <button
                      className="bg-slate-700 hover:bg-slate-600 p-2 rounded-lg text-white w-[40%] cursor-pointer"
                      onClick={changeUsername ? changeUserName : () => setchangeUsername(true)}
                    >
                      {changeUsername ? "Update Now" : "Change"}
                    </button>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Registered Email:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.Email}</h3>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Account Type:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.isPremium ? "Premium" : "Basic"}</h3>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Account Creation Date:</h2>
                    <div className="flex bg-blue-100 items-center gap-1 p-2 rounded-lg">
                      <Image src="/calendar.png" className="w-[18px] h-[18px]" width={18} height={18} alt="calendar" />
                      <h3 className="bg-blue-100">
                        {new Date(personalDetails.createdAt).toLocaleDateString()}{" "}
                        {new Date(personalDetails.createdAt).toLocaleTimeString()}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h2 className="text-lg md:text-xl poppins-semi">Total Links Created:</h2>
                    <h3 className="bg-blue-100 p-2 rounded-lg">{personalDetails.totalLinks}</h3>
                  </div>

                  <div className="flex justify-end mt-6">
                    <button
                      className="p-3 bg-gray-900 hover:bg-gray-700 text-white rounded-md cursor-pointer"
                      onClick={() => setshowPersonalDetails(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  return (
                    <div
                      key={index}
                      className="bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] p-4 sm:p-5 flex flex-col gap-4 hover:-translate-y-0.5 transition-transform"
                    >
                      {/* Top Row: Domain & Action Buttons */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b-2 border-black/15">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={`https://www.google.com/s2/favicons?sz=64&domain=${domain}`}
                            className="w-7 h-7 border border-black"
                            width={28}
                            height={28}
                            alt="favicon"
                          />
                          <span className="font-bungee text-sm sm:text-base text-black">
                            {domain}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            className="p-1.5 bg-white border border-black shadow-[1px_1px_0px_#000] hover:bg-[#FEF3C7] cursor-pointer"
                            title="Link Info"
                            onClick={() => {
                              setSelectedItem(items);
                              setinfoBox(true);
                            }}
                          >
                            <Info className="w-4 h-4 text-black" />
                          </button>

                          <button
                            type="button"
                            className="px-2.5 py-1 bg-[#FACC15] border border-black shadow-[1px_1px_0px_#000] hover:bg-[#FDE047] font-bungee text-xs text-black flex items-center gap-1 cursor-pointer"
                            onClick={() => handleCopy(items.fullShortUrl)}
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>COPY</span>
                          </button>

                          <button
                            type="button"
                            data-testid="edit-link-btn"
                            className="px-2.5 py-1 bg-white border border-black shadow-[1px_1px_0px_#000] hover:bg-gray-100 font-bungee text-xs text-black flex items-center gap-1 cursor-pointer"
                            onClick={() => {
                              setEditingItem(items);
                              setshowEditBox(true);
                            }}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>EDIT</span>
                          </button>

                          <button
                            type="button"
                            className="px-2.5 py-1 bg-white border border-black shadow-[1px_1px_0px_#000] hover:bg-gray-100 font-bungee text-xs text-black flex items-center gap-1 cursor-pointer"
                            onClick={() => setActiveModalShortName(items.LongUrl)}
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>QR</span>
                          </button>

                          <button
                            type="button"
                            className="px-2.5 py-1 bg-[#EF4444] text-white border border-black shadow-[1px_1px_0px_#000] hover:bg-[#DC2626] font-bungee text-xs flex items-center gap-1 cursor-pointer"
                            onClick={() => handleDelete(items.ShortName)}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>DELETE</span>
                          </button>
                        </div>
                      </div>

                      {/* Middle: Short & Long URLs */}
                      <div className="flex flex-col gap-1">
                        <Link
                          href={items.fullShortUrl}
                          target="_blank"
                          className="font-bungee text-base sm:text-lg text-[#EF4444] hover:text-black underline break-all"
                        >
                          {items.fullShortUrl}
                        </Link>
                        <Link
                          href={items.LongUrl}
                          target="_blank"
                          className="font-space text-xs sm:text-sm font-bold text-black/60 hover:text-black truncate"
                        >
                          {truncateUrl(items.LongUrl)}
                        </Link>
                      </div>

                      {/* Bottom Row: Analytics & Date */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/10 text-xs font-space font-bold text-black/75">
                        <div className="flex items-center gap-3">
                          <div className="relative inline-block">
                            <button
                              type="button"
                              disabled={!isPremium}
                              className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-3 py-1.5 font-bungee text-[11px] disabled:opacity-60"
                              title="Click Data"
                            >
                              <Link
                                href={`/user/${username}/analytics/${items.ShortName}?username=${username}`}
                                className="w-full h-full"
                              >
                                VIEW ANALYTICS 📊
                              </Link>
                            </button>

                            {!isPremium && (
                              <div
                                onClick={() => setshowUpgradeBox(true)}
                                className="absolute inset-0 z-10 flex items-center justify-center bg-white/75 backdrop-blur-xs border-2 border-black cursor-pointer"
                                title="Upgrade to Pro to view analytics"
                              >
                                <Lock className="w-3.5 h-3.5 text-[#EF4444]" />
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Calendar className="w-3.5 h-3.5 text-black/50" />
                            <span>{items.time}</span>
                            <span>{items.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="font-bungee text-[11px] text-black">CLICKS:</span>
                          <span className="px-2 py-0.5 bg-[#FACC15] text-black border border-black font-bungee text-xs shadow-[1px_1px_0px_#000]">
                            {items.clicks ?? 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}

              {(!data || data.length === 0) && (
                <div className="p-12 text-center bg-[#FFFDF0] border-2 border-dashed border-black/30">
                  <h3 className="font-bungee text-base text-black/50">
                    NO LINKS CREATED YET. TRIM YOUR FIRST URL ABOVE!
                  </h3>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= MODAL: EDIT LINK ================= */}
        {showEditBox && editingItem && (
          <div data-testid="edit-link-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-lg bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 max-h-[85vh] overflow-y-auto flex flex-col gap-5 animate-slideDown">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                <h3 className="font-bungee text-lg text-black">EDIT LINK</h3>
                <button
                  onClick={handleEditCancel}
                  className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              {/* Short Name Edit */}
              <div className="space-y-1 font-space">
                <label className="block font-bungee text-xs uppercase mb-1">
                  Short Alias:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 p-2.5 bg-[#FFFDF0] border-2 border-black font-bold text-xs sm:text-sm"
                    value={changeShortName ? newshortName : editingItem.ShortName || ""}
                    onChange={(e) => setnewshortName(e.target.value)}
                  />
                  {!changeShortName && (
                    <button
                      className="brutal-btn bg-[#FACC15] px-3 font-bungee text-xs"
                      onClick={() => {
                        setnewshortName(editingItem.ShortName || "");
                        setChangeShortName(true);
                      }}
                    >
                      EDIT
                    </button>
                  )}
                </div>
                {showLenghtError && <p className="text-[#DC2626] text-xs font-bold">Alias cannot be empty</p>}
                {showConflictError && <p className="text-[#DC2626] text-xs font-bold">Alias already taken</p>}
              </div>

              {!isPremium && (
                <div className="p-2.5 bg-[#FEE2E2] border-2 border-[#DC2626] font-space text-xs font-bold text-[#DC2626]">
                  Premium Package Required for these features 👇
                </div>
              )}

              <div className="p-2.5 bg-[#FEF3C7] border-2 border-black font-space text-xs font-bold text-black">
                If you want to remove anything Click on Change button and in input field write <b>remove.</b>
              </div>

              {/* UTM Info Edit */}
              <div className="space-y-2 font-space pt-2 border-t border-black/15">
                <span className="block font-bungee text-xs uppercase">Campaign UTMs:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <span className="text-[10px] font-bold block mb-1">Source</span>
                    <input
                      value={changeUtmSource ? utmnewSource : editingItem.utm?.source || "Not Set"}
                      disabled={!isPremium || !changeUtmSource}
                      onChange={(e) => setutmnewSource(e.target.value)}
                      className="w-full p-2 bg-[#FFFDF0] border-2 border-black text-xs font-bold disabled:opacity-60"
                    />
                    {!changeUtmSource && (
                      <button
                        type="button"
                        disabled={!isPremium}
                        className={`mt-1 w-full text-[10px] font-bungee py-1 ${isPremium ? "bg-black text-white cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        onClick={() => {
                          if (!isPremium) return;
                          setutmnewSource(editingItem.utm?.source || "");
                          setChangeUtmSource(true);
                        }}
                      >
                        {editingItem.utm?.source ? "CHANGE" : "ADD"}
                      </button>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold block mb-1">Medium</span>
                    <input
                      value={changeUtmMedium ? utmnewMedium : editingItem.utm?.medium || "Not Set"}
                      disabled={!isPremium || !changeUtmMedium}
                      onChange={(e) => setutmnewMedium(e.target.value)}
                      className="w-full p-2 bg-[#FFFDF0] border-2 border-black text-xs font-bold disabled:opacity-60"
                    />
                    {!changeUtmMedium && (
                      <button
                        type="button"
                        disabled={!isPremium}
                        className={`mt-1 w-full text-[10px] font-bungee py-1 ${isPremium ? "bg-black text-white cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        onClick={() => {
                          if (!isPremium) return;
                          setutmnewMedium(editingItem.utm?.medium || "");
                          setChangeUtmMedium(true);
                        }}
                      >
                        {editingItem.utm?.medium ? "CHANGE" : "ADD"}
                      </button>
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold block mb-1">Campaign</span>
                    <input
                      value={changeUtmCampaign ? utmnewCampaign : editingItem.utm?.campaign || "Not Set"}
                      disabled={!isPremium || !changeUtmCampaign}
                      onChange={(e) => setutmnewCampaign(e.target.value)}
                      className="w-full p-2 bg-[#FFFDF0] border-2 border-black text-xs font-bold disabled:opacity-60"
                    />
                    {!changeUtmCampaign && (
                      <button
                        type="button"
                        disabled={!isPremium}
                        className={`mt-1 w-full text-[10px] font-bungee py-1 ${isPremium ? "bg-black text-white cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                        onClick={() => {
                          if (!isPremium) return;
                          setutmnewCampaign(editingItem.utm?.campaign || "");
                          setChangeUtmCampaign(true);
                        }}
                      >
                        {editingItem.utm?.campaign ? "CHANGE" : "ADD"}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Expiry Date Edit */}
              <div className="space-y-1 font-space pt-2 border-t border-black/15">
                <label className="block font-bungee text-xs uppercase mb-1">
                  Expiry Date:
                </label>
                <div className="flex gap-2">
                  <input
                    type={changeExpireAt ? "date" : "text"}
                    disabled={!isPremium || !changeExpireAt}
                    value={
                      changeExpireAt
                        ? expireAt || ""
                        : editingItem.expireAt
                        ? new Date(editingItem.expireAt).toLocaleDateString()
                        : "Not Set"
                    }
                    onChange={(e) => setexpireAt(e.target.value)}
                    className="flex-1 p-2.5 bg-[#FFFDF0] border-2 border-black font-bold text-xs sm:text-sm disabled:opacity-60"
                  />
                  {!changeExpireAt && (
                    <button
                      type="button"
                      disabled={!isPremium}
                      className={`px-3 font-bungee text-xs border-2 border-black ${isPremium ? "bg-[#FACC15] text-black cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                      onClick={() => {
                        if (!isPremium) return;
                        setexpireAt(editingItem.expireAt ? new Date(editingItem.expireAt).toISOString().slice(0, 10) : "");
                        setChangeExpireAt(true);
                      }}
                    >
                      {editingItem.expireAt ? "CHANGE" : "ADD"}
                    </button>
                  )}
                </div>
                {showexpiryDateError && (
                  <p className="text-[#DC2626] text-xs font-bold">Please select a expiry future date</p>
                )}
              </div>

              {/* Max Clicks Edit */}
              <div className="space-y-1 font-space pt-2 border-t border-black/15">
                <label className="block font-bungee text-xs uppercase mb-1">
                  Max Clicks:
                </label>
                <div className="flex gap-2">
                  <input
                    type={changeMaxClicks ? "number" : "text"}
                    disabled={!isPremium || !changeMaxClicks}
                    value={changeMaxClicks ? newmaxClicks ?? "" : editingItem.maxClicks ?? "Not Set"}
                    onChange={(e) => setnewmaxClicks(Number(e.target.value))}
                    className="flex-1 p-2.5 bg-[#FFFDF0] border-2 border-black font-bold text-xs sm:text-sm disabled:opacity-60"
                  />
                  {!changeMaxClicks && (
                    <button
                      type="button"
                      disabled={!isPremium}
                      className={`px-3 font-bungee text-xs border-2 border-black ${isPremium ? "bg-[#FACC15] text-black cursor-pointer" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                      onClick={() => {
                        if (!isPremium) return;
                        setnewmaxClicks(editingItem.maxClicks ?? null);
                        setChangeMaxClicks(true);
                      }}
                    >
                      {editingItem.maxClicks ? "CHANGE" : "ADD"}
                    </button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t-2 border-black">
                <button
                  className="brutal-btn bg-white px-4 py-2 font-bungee text-xs"
                  onClick={handleEditCancel}
                >
                  CANCEL
                </button>
                <button
                  className="brutal-btn brutal-btn-yellow px-5 py-2 font-bungee text-xs"
                  onClick={() => handleUpdate(editingItem._id, editingItem.ShortName)}
                  disabled={Loading}
                >
                  {Loading ? "SAVING..." : "SAVE CHANGES"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODAL: LINK DETAILS ================= */}
        {infoBox && selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-4 animate-slideDown">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                <h3 className="font-bungee text-lg text-black">LINK METADATA</h3>
                <button
                  onClick={() => setinfoBox(false)}
                  className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <div className="space-y-3 font-space text-xs sm:text-sm font-bold">
                <div>
                  <span className="font-bungee text-[11px] block mb-1">Source / Medium / Campaign:</span>
                  <div className="p-2.5 bg-[#FFFDF0] border-2 border-black">
                    {selectedItem.utm?.source || selectedItem.utm?.medium || selectedItem.utm?.campaign
                      ? `${selectedItem.utm?.source || "none"} / ${selectedItem.utm?.medium || "none"} / ${selectedItem.utm?.campaign || "none"}`
                      : "(Not Configured)"}
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Expiration Schedule:</span>
                  <div className="p-2.5 bg-[#FFFDF0] border-2 border-black">
                    {selectedItem.expireAt
                      ? `${new Date(selectedItem.expireAt).toLocaleDateString()} 12:00 am`
                      : "(Not Set)"}
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Max Clicks:</span>
                  <div className="p-2.5 bg-[#FFFDF0] border-2 border-black">
                    {selectedItem?.maxClicks ? selectedItem.maxClicks : "(Not Set)"}
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Created At:</span>
                  <div className="p-2.5 bg-[#FFFDF0] border-2 border-black">
                    {new Date(selectedItem.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <button
                className="brutal-btn bg-black text-[#FACC15] py-2 px-4 font-bungee text-xs self-end mt-2"
                onClick={() => setinfoBox(false)}
              >
                CLOSE
              </button>
            </div>
          </div>
        )}

        {/* ================= MODAL: QR CODE ================= */}
        {ActiveModalShortName && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-4 animate-slideDown">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                <h3 className="font-bungee text-lg text-black">EXPORT QR CODE</h3>
                <button
                  onClick={() => setActiveModalShortName("")}
                  className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <QRCodeGenerator ShortName={ActiveModalShortName} />
            </div>
          </div>
        )}

        {/* ================= MODAL: DELETE ALL CONFIRMATION ================= */}
        {showDeleteConfirmation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-4 animate-slideDown">
              <div className="flex items-center gap-2 text-[#DC2626]">
                <AlertTriangle className="w-6 h-6 stroke-[3]" />
                <h3 className="font-bungee text-lg">DELETE ALL LINKS?</h3>
              </div>
              <p className="font-space text-xs sm:text-sm font-bold text-black/80">
                This action is destructive and irreversible. All shortened links and click analytics will be permanently erased.
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  className="brutal-btn bg-white px-4 py-2 font-bungee text-xs"
                  onClick={() => setshowDeleteConfirmation(false)}
                >
                  CANCEL
                </button>
                <button
                  className="brutal-btn brutal-btn-red px-5 py-2 font-bungee text-xs"
                  onClick={handleDeleteAll}
                >
                  DELETE ALL PERMANENTLY
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODAL: PERSONAL DETAILS ================= */}
        {showPersonalDetails && personalDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 sm:p-8 flex flex-col gap-5 animate-slideDown">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black">
                <h3 className="font-bungee text-lg text-black">ACCOUNT PROFILE</h3>
                <button
                  onClick={() => setshowPersonalDetails(false)}
                  className="p-1 hover:bg-[#EF4444] hover:text-white border border-black"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <div className="space-y-3 font-space text-xs sm:text-sm font-bold">
                <div>
                  <span className="font-bungee text-[11px] block mb-1">Username:</span>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 p-2 bg-[#FFFDF0] border-2 border-black font-bold"
                      value={changeUsername ? newUsername : personalDetails.Username}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\s/g, "");
                        setnewUsername(val);
                      }}
                      disabled={!changeUsername}
                      placeholder="Username (no spaces)"
                    />
                    <button
                      className="brutal-btn bg-[#FACC15] px-3 font-bungee text-xs"
                      onClick={changeUsername ? changeUserName : () => setchangeUsername(true)}
                    >
                      {changeUsername ? "SAVE" : "EDIT"}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Email:</span>
                  <div className="p-2 bg-[#FFFDF0] border-2 border-black">{personalDetails.Email}</div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Account Tier:</span>
                  <div className="p-2 bg-[#FEF3C7] border-2 border-black font-bungee">
                    {personalDetails.isPremium ? "Premium" : "Basic"}
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Account Creation Date:</span>
                  <div className="p-2 bg-[#FFFDF0] border-2 border-black">
                    {new Date(personalDetails.createdAt).toLocaleDateString()}{" "}
                    {new Date(personalDetails.createdAt).toLocaleTimeString()}
                  </div>
                </div>

                <div>
                  <span className="font-bungee text-[11px] block mb-1">Total Links Shortened:</span>
                  <div className="p-2 bg-[#FFFDF0] border-2 border-black">{personalDetails.totalLinks || 0}</div>
                </div>
              </div>

              <button
                className="brutal-btn bg-black text-[#FACC15] py-2 px-4 font-bungee text-xs self-end mt-2"
                onClick={() => setshowPersonalDetails(false)}
              >
                CLOSE
              </button>
            </div>
          </div>
        )}

        {showUpgradeBox && <Upgrade2premium setshowUpgradeBox={setshowUpgradeBox} />}
      </div>
    </>
  );
}
