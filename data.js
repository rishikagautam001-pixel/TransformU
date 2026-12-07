// ===== EDIT ME: settings, prices and content links =====
const CONFIG = {
  razorpayKey: "",   // paste your Razorpay KEY ID here (rzp_test_... or rzp_live_...) to enable real payments
  brand: "Transform-U"
};

// price is in rupees (0 = free). Prices below are PLACEHOLDERS - change them.
// "access" = the real link a buyer gets after purchase (video page, Zoom/Meet link, download file).
const CATALOG = [
  { id:"c1", type:"course", emoji:"🌿", title:"The Life Reset Mastery: Transform Your Mind, Heal Your Body & Reprogram Your Energy", price:2999,
    meta:"Self-paced · Video lessons",
    desc:"Experience a total life transformation through mind, body, and energy renewal in The Life Reset Mastery course.",
    access:"#" },

  { id:"w1", type:"webinar", emoji:"🔥", title:"Power and Emotion", price:199,
    date:"2027-01-03T18:00",
    desc:"Write one or two lines about this live session.",
    access:"#" },
  { id:"w2", type:"webinar", emoji:"🪁", title:"Transform You: A Message on Makar Sankranti", price:0,
    date:"2027-01-14T18:00",
    desc:"A special live message for Makar Sankranti.",
    access:"#" },

  { id:"p1", type:"product", emoji:"🌱", title:"Gut–Mind Access Hacks", price:299,
    meta:"PDF guide · Instant download",
    desc:"Hacks of Gut-Mind Axix is a revolutionary supplement designed to support gut health and cognitive function. This powerful blend of natural ingredients works synergistically to nourish the gut microbiome and promote optimal brain health. By targeting both the gut and the mind, Hacks of Gut-Mind Axix helps improve digestion, boost mental clarity, and support overall well-being. Whether you're looking to enhance your cognitive performance or improve your gut health, this innovative supplement is the perfect solution. Say goodbye to digestive issues and brain fog with Hacks of Gut-Mind Axix!",
    access:"#" }
];