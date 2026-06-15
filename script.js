const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1429669236900364471/-Ol3OUjouFzeibt8g7822ZKcqWzv9U0s5IB0K7wt1exPRjhL8jwRDpRKs1NwYHqAd-I5";

// Fix select placeholder color on change
document.querySelectorAll('select').forEach(sel => {
  sel.addEventListener('change', function () {
    this.classList.toggle('placeholder-selected', this.value === '');
  });
});

document.getElementById('regForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const age     = document.getElementById('age').value.trim();
  const address = document.getElementById('address').value.trim();
  const email   = document.getElementById('email').value.trim();
  const course  = document.getElementById('course').value;
  const year    = document.getElementById('year').value;
  const btn     = document.getElementById('submitBtn');
  const status  = document.getElementById('status');

  // Validate all fields
  if (!name || !age || !address || !email || !course || !year) {
    status.className = 'status error';
    status.textContent = '⚠️ Please fill out all fields.';
    return;
  }

  btn.disabled = true;
  status.className = 'status loading';
  status.textContent = '⏳ Submitting...';

  const now = new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila' });

  const payload = {
    username: "Registration Bot",
    avatar_url: "https://cdn.discordapp.com/attachments/1425305534063579220/1516131972760469605/FB_IMG_1781544413041.jpg",
    embeds: [{
      title: "📋 New Student Registration",
      color: 0x00d4ff,
      fields: [
        { name: "👤 Full Name",  value: name,    inline: true },
        { name: "🎂 Age",        value: age,     inline: true },
        { name: "📧 Email",      value: email,   inline: false },
        { name: "🏠 Address",    value: address, inline: false },
        { name: "📚 Course",     value: course,  inline: true },
        { name: "🎓 Year Level", value: year,    inline: true },
      ],
      footer: { text: `Submitted on ${now}` },
      thumbnail: {
        url: "https://cdn.discordapp.com/attachments/1425305534063579220/1516131972760469605/FB_IMG_1781544413041.jpg"
      }
    }]
  };

  try {
    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok || res.status === 204) {
      status.className = 'status success';
      status.textContent = '✅ Registration submitted successfully!';
      document.getElementById('regForm').reset();
      document.querySelectorAll('select').forEach(s => s.classList.add('placeholder-selected'));
    } else {
      throw new Error(`Discord returned ${res.status}`);
    }
  } catch (err) {
    status.className = 'status error';
    status.textContent = '❌ Failed to submit. Check your webhook URL and try again.';
    console.error(err);
  } finally {
    btn.disabled = false;
  }
});

