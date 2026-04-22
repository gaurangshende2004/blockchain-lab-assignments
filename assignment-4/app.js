async function uploadFile() {
  try {
    console.log("Upload clicked");

    const file = document.getElementById("fileInput").files[0];

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData
    });

    const text = await res.text();
    console.log("RAW RESPONSE:", text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      alert("Invalid response from server");
      return;
    }

    if (!data.IpfsHash) {
      alert("Upload failed: " + JSON.stringify(data));
      return;
    }

    document.getElementById("cid").innerText = data.IpfsHash;

    document.getElementById("preview").src =
      "https://gateway.pinata.cloud/ipfs/" + data.IpfsHash;

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
}