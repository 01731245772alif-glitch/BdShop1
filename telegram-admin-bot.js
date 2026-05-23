/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║        TELEGRAM ADMIN BOT - Firebase Controller          ║
 * ║         MyShop BD — সম্পূর্ণ কনফিগার করা আছে           ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * চালু করুন:
 *   npm install node-telegram-bot-api firebase-admin
 *   node telegram-admin-bot.js
 */

const TelegramBot = require('node-telegram-bot-api');
const admin = require('firebase-admin');

// ══════════════════════════════════════
//  ⚙️  কনফিগ — সব সেট করা আছে
// ══════════════════════════════════════

const BOT_TOKEN = '8842970378:AAG_kxqIa2z7M3lL6VlFOnA8Fy215KSI9jo';
const ADMIN_CHAT_ID = '8924962172';
const DATABASE_URL = 'https://my-shop-bd-55f77-default-rtdb.firebaseio.com';

const serviceAccount = {
  type: "service_account",
  project_id: "my-shop-bd-55f77",
  private_key_id: "65a6ac533784db77cd04a8eb6d398fe928ee7c88",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC3gAWj6ei9uLMn\nAQMKSxyAWFOmFbsfJjEShorxvbILu7JLOOGY1CTYdZf9cyGFE8FJ1kdWAaIJWlVv\neH/SQyEdeHu8pU1zU4xNpyYNsMvIjcZG6ngEZn8ff7yRX7h9G6Rh7aSwQukHyGll\n+Mc+eRfSGQjpjz96xyQmfypO7ErT8x2TprtmWDQjm92g9qWR+Ob72ga0orGMIB8p\n3KKNTzDBC96ocWQuUIXju/z2H1DFVPrIynKWOms5UJuhWCOCUVFG3cMu+6udDcNz\nudXvXcK/U8kIoJsi+GNQE8gRhxG6zSLFZzJRgZjVz8fF7wqzpDyrRj2eCBQf8xWi\nq/HS+v9bAgMBAAECggEAQYO5P80HFhmICRBw6+9mRSKD9wPCM7xYf+M+X1HZbBv+\n66Fq1jxDzW6qrcg5uwATHhAdlwTtO8afQzWz+TeTbqiyEOe5z8eQC7d2PCQXlcqc\ndHxJDlUj5PSfuA2DWlOQrJACoRW6ildQ3iHkzRbB3PaoOm80/Fp2OzJiwhvWGXaT\n85LEKOuFvfFfWCqKnEkVv3tpwSaTt2CR8ZoCmOFjX6y893ZlKc06o3KgYhne7tvc\nSOzfLjcEguy12mcQmKF+hD1V8KeYihjPdjuGXdki05x1rvUVkM9QI/EQ/d0I1gvs\nPn2OsBzEHC49Krl9nrIKbL8YCgPl/XVXjxSRrmHdqQKBgQDjQs32DkMpqaVG8Oqs\nR2Na7gbWOh71h4tdl397wMzozYUE6d0c1dk+TSJoXoc1FNSAokbaP6hPyB+lEUHg\n8pYGhCEl86d56+Gng9dF6vUPFuRZ1w8f1Aw+JL4N8+317BtuNBdIQvkkjamwux58\nyCNETbJ8qymekp52LMGM2vviSQKBgQDOtIg6Isa5cXdl2OKEC54IB56mEgPCsTxg\nswoPFfG3br9CmX29NwPxDhOqf6+Co/t3px3navfDB5ObxM5zGTav4nYhkTKrTaDf\n/G8wotaYcJhtNAsgpHcI3jBCvvnE4DUphsijruejK2XYGYzgNxN7yiSq+9SKjf0l\nHBQluySUgwKBgQCgQU2Hg0stJ+naeqyhS73uMwczLc0DCs/l8Zz+IVjdmX+BlYBM\ngygsXKw0uOPTNJsdElGwOU9w4wgdmGvCOo48jhPp9UVWHlYDkF7PeP3R5CymhZau\ntRLlB3fV0vssfZBiR+1bEY8qjZLpgyneiCsGUVvZucEhhvajErBxqUIRsQKBgQCv\nTpFSrPfZgw/+QskpsCihKsU0l4a08lgAsxfO34+XQMfZFhB8D1K6eHPZYF1b8PNu\n8T79a80hjSV1MJ7fIv0sgmYp5dkRS88q6A7tMs3Jj4TW6RKe5p1F2hsYIJv4iybL\nR1KW79nomv/PHSxLZKqTjEc49Ee4EuAlPwEfVu6ZPQKBgE16Dz3qksW3e8XN8387\nINQ/kOyVnnrupqI4aJ8UJ4zJYA+0dVRx6dl6fXF7iGxrILWyfIkXKaw2dWy+9W5d\n6+XyO780AFSNlRDxvrWJgAIIIWipG48kjqIqFcTmQuhASQT/lDXM4MYl2yUr3uHl\n9xEn8HXWge04UP3rU/pR3s4H\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-fbsvc@my-shop-bd-55f77.iam.gserviceaccount.com",
  client_id: "118428612837565255519",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40my-shop-bd-55f77.iam.gserviceaccount.com",
  universe_domain: "googleapis.com"
};

// ══════════════════════════════════════
//  🔥  Firebase Initialize
// ══════════════════════════════════════

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: DATABASE_URL
});

const db = admin.database();

// ══════════════════════════════════════
//  🤖  Bot Initialize
// ══════════════════════════════════════

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

function isAdmin(chatId) {
  return String(chatId) === String(ADMIN_CHAT_ID);
}

function deny(chatId) {
  bot.sendMessage(chatId, '🚫 *অনুমতি নেই!*', { parse_mode: 'Markdown' });
}

// ══════════════════════════════════════
//  📋  মেইন মেনু
// ══════════════════════════════════════

const mainMenuKeyboard = {
  reply_markup: {
    keyboard: [
      ['📊 ড্যাশবোর্ড', '📦 প্রোডাক্ট'],
      ['🛒 অর্ডার', '👥 ইউজার'],
      ['🎟️ কুপন', '💳 পেমেন্ট সেটিং'],
      ['🏷️ ব্র্যান্ড সেটিং', '📞 কন্টাক্ট সেটিং'],
      ['💬 সাপোর্ট চ্যাট', '⚙️ সেটিংস']
    ],
    resize_keyboard: true
  },
  parse_mode: 'Markdown'
};

// ══════════════════════════════════════
//  🚀  /start
// ══════════════════════════════════════

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  if (!isAdmin(chatId)) return deny(chatId);

  bot.sendMessage(chatId, `
🌟 *MyShop BD Admin Bot*
━━━━━━━━━━━━━━━━━━━━

স্বাগতম! টেলিগ্রাম থেকে সম্পূর্ণ ওয়েবসাইট কন্ট্রোল করুন।

📊 ড্যাশবোর্ড — সব স্ট্যাটস
📦 প্রোডাক্ট — যোগ/সম্পাদনা/মুছুন
🛒 অর্ডার — কনফার্ম/বাতিল করুন
👥 ইউজার — ব্যান/আনব্যান
🎟️ কুপন — তৈরি/বন্ধ/মুছুন
💳 পেমেন্ট — বিকাশ/নগদ/রকেট
🏷️ ব্র্যান্ড — নাম ও লোগো
📞 কন্টাক্ট — যোগাযোগ তথ্য
💬 সাপোর্ট — ইউজার চ্যাট
🔔 নতুন অর্ডারে স্বয়ংক্রিয় এলার্ট

নিচের মেনু থেকে বেছে নিন 👇
`, mainMenuKeyboard);
});

// ══════════════════════════════════════
//  📊  ড্যাশবোর্ড
// ══════════════════════════════════════

async function showDashboard(chatId) {
  const m = await bot.sendMessage(chatId, '⏳ লোড হচ্ছে...');
  try {
    const [products, orders, users, coupons] = await Promise.all([
      db.ref('products').once('value'),
      db.ref('orders').once('value'),
      db.ref('users').once('value'),
      db.ref('coupons').once('value')
    ]);

    const orderData = orders.val() || {};
    const today = new Date().toDateString();
    let todayOrders = 0, totalRevenue = 0, pendingOrders = 0;

    Object.values(orderData).forEach(o => {
      if (new Date(o.timestamp || o.createdAt || 0).toDateString() === today) todayOrders++;
      if (o.status === 'pending' || !o.status) pendingOrders++;
      totalRevenue += parseFloat(o.totalAmount || o.amount || 0);
    });

    bot.editMessageText(`
📊 *ড্যাশবোর্ড রিপোর্ট*
━━━━━━━━━━━━━━━━━━━━

📦 মোট প্রোডাক্ট: *${products.numChildren()}টি*
🛒 মোট অর্ডার: *${orders.numChildren()}টি*
🕐 আজকের অর্ডার: *${todayOrders}টি*
⏳ পেন্ডিং অর্ডার: *${pendingOrders}টি*
💰 মোট রেভেনিউ: *৳${totalRevenue.toFixed(0)}*
👥 মোট ইউজার: *${users.numChildren()}জন*
🎟️ মোট কুপন: *${coupons.numChildren()}টি*

🕒 ${new Date().toLocaleString('bn-BD')}
`, { chat_id: chatId, message_id: m.message_id, parse_mode: 'Markdown' });
  } catch (err) {
    bot.editMessageText(`❌ এরর: ${err.message}`, { chat_id: chatId, message_id: m.message_id });
  }
}

// ══════════════════════════════════════
//  📦  প্রোডাক্ট
// ══════════════════════════════════════

async function showProducts(chatId) {
  try {
    const snapshot = await db.ref('products').once('value');
    const products = snapshot.val();

    if (!products) {
      return bot.sendMessage(chatId, '📦 কোনো প্রোডাক্ট নেই।', {
        parse_mode: 'Markdown',
        reply_markup: { inline_keyboard: [[{ text: '➕ নতুন প্রোডাক্ট যোগ', callback_data: 'add_product' }]] }
      });
    }

    const list = Object.entries(products);
    let message = `📦 *প্রোডাক্ট তালিকা (${list.length}টি)*\n━━━━━━━━━━━━━━━━━━━━\n\n`;
    const buttons = [];

    list.slice(0, 10).forEach(([id, p], i) => {
      message += `*${i + 1}. ${p.title || p.name || 'নামহীন'}*\n`;
      message += `   💰 ৳${p.discountPrice || p.realPrice || 0}\n\n`;
      buttons.push([
        { text: `✏️ ${(p.title || p.name || 'নামহীন').slice(0, 20)}`, callback_data: `edit_product_${id}` },
        { text: '🗑️ মুছুন', callback_data: `delete_product_${id}` }
      ]);
    });

    buttons.push([{ text: '➕ নতুন প্রোডাক্ট যোগ', callback_data: 'add_product' }]);
    if (list.length > 10) message += `_...আরও ${list.length - 10}টি আছে_`;

    bot.sendMessage(chatId, message, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: buttons } });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  🛒  অর্ডার
// ══════════════════════════════════════

async function showOrders(chatId) {
  try {
    const snapshot = await db.ref('orders').once('value');
    const orders = snapshot.val();

    if (!orders) return bot.sendMessage(chatId, '🛒 কোনো অর্ডার নেই।');

    const list = Object.entries(orders).sort((a, b) => (b[1].timestamp || 0) - (a[1].timestamp || 0));
    let message = `🛒 *সাম্প্রতিক অর্ডার (মোট ${list.length}টি)*\n━━━━━━━━━━━━━━━━━━━━\n\n`;
    const buttons = [];

    list.slice(0, 6).forEach(([id, o], i) => {
      const statusIcon = { pending: '⏳', confirmed: '✅', cancelled: '❌', delivered: '📬' }[o.status] || '⏳';
      message += `${statusIcon} *#${i + 1} — ${o.userName || o.userInput?.name || 'অজানা'}*\n`;
      message += `   💰 ৳${o.totalAmount || o.amount || 0} | 💳 ${o.paymentMethod || 'N/A'}\n`;
      message += `   TXN: \`${o.userInput?.utrId || 'N/A'}\`\n\n`;
      buttons.push([
        { text: '✅ কনফার্ম', callback_data: `order_confirm_${id}` },
        { text: '❌ বাতিল', callback_data: `order_cancel_${id}` },
        { text: '📋 বিস্তারিত', callback_data: `order_detail_${id}` }
      ]);
    });

    bot.sendMessage(chatId, message, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: buttons } });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  👥  ইউজার
// ══════════════════════════════════════

async function showUsers(chatId) {
  try {
    const snapshot = await db.ref('users').once('value');
    const users = snapshot.val();

    if (!users) return bot.sendMessage(chatId, '👥 কোনো ইউজার নেই।');

    const list = Object.entries(users);
    let message = `👥 *ইউজার তালিকা (${list.length}জন)*\n━━━━━━━━━━━━━━━━━━━━\n\n`;
    const buttons = [];

    list.slice(0, 8).forEach(([id, u]) => {
      const icon = u.banned ? '🚫' : '✅';
      message += `${icon} *${u.name || u.displayName || 'নামহীন'}*\n   📧 ${u.email || 'N/A'}\n\n`;
      buttons.push([
        { text: u.banned ? '✅ আনব্যান' : '🚫 ব্যান', callback_data: `${u.banned ? 'unban' : 'ban'}_user_${id}` },
        { text: '📋 বিস্তারিত', callback_data: `user_detail_${id}` }
      ]);
    });

    bot.sendMessage(chatId, message, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: buttons } });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  🎟️  কুপন
// ══════════════════════════════════════

async function showCoupons(chatId) {
  try {
    const snapshot = await db.ref('coupons').once('value');
    const coupons = snapshot.val();

    if (!coupons) {
      return bot.sendMessage(chatId, '🎟️ কোনো কুপন নেই।', {
        reply_markup: { inline_keyboard: [[{ text: '➕ নতুন কুপন তৈরি', callback_data: 'add_coupon' }]] }
      });
    }

    const list = Object.entries(coupons);
    let message = `🎟️ *কুপন তালিকা (${list.length}টি)*\n━━━━━━━━━━━━━━━━━━━━\n\n`;
    const buttons = [];

    list.forEach(([id, c]) => {
      const icon = c.active !== false ? '✅' : '❌';
      message += `${icon} \`${c.code}\` — ${c.discountType === 'percentage' ? c.discountValue + '%' : '৳' + c.discountValue} ছাড়\n`;
      message += `   ব্যবহার: ${c.usedCount || 0}/${c.usageLimit || '∞'}\n\n`;
      buttons.push([
        { text: c.active !== false ? '❌ বন্ধ করুন' : '✅ চালু করুন', callback_data: `toggle_coupon_${id}` },
        { text: '🗑️ মুছুন', callback_data: `delete_coupon_${id}` }
      ]);
    });

    buttons.push([{ text: '➕ নতুন কুপন তৈরি', callback_data: 'add_coupon' }]);
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: buttons } });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  💳  পেমেন্ট
// ══════════════════════════════════════

async function showPaymentSettings(chatId) {
  try {
    const snapshot = await db.ref('meta/payment').once('value');
    const data = snapshot.val() || {};
    const methods = data.methods || {};

    bot.sendMessage(chatId, `
💳 *পেমেন্ট সেটিংস*
━━━━━━━━━━━━━━━━━━━━

🟢 সক্রিয় পদ্ধতি: *${data.activeMethod || 'bkash'}*

বিকাশ: ${methods.bkash?.enabled ? '✅' : '❌'} | \`${methods.bkash?.number || 'সেট নেই'}\`
নগদ: ${methods.nagad?.enabled ? '✅' : '❌'} | \`${methods.nagad?.number || 'সেট নেই'}\`
রকেট: ${methods.rocket?.enabled ? '✅' : '❌'} | \`${methods.rocket?.number || 'সেট নেই'}\`
`, {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '✏️ বিকাশ নম্বর', callback_data: 'edit_bkash' }],
          [{ text: '✏️ নগদ নম্বর', callback_data: 'edit_nagad' }],
          [{ text: '✏️ রকেট নম্বর', callback_data: 'edit_rocket' }]
        ]
      }
    });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  🏷️  ব্র্যান্ড
// ══════════════════════════════════════

async function showBrandSettings(chatId) {
  try {
    const snapshot = await db.ref('meta/brand').once('value');
    const data = snapshot.val() || {};

    bot.sendMessage(chatId, `
🏷️ *ব্র্যান্ড সেটিংস*
━━━━━━━━━━━━━━━━━━━━

📛 নাম: *${data.name || 'সেট নেই'}*
🖼️ লোগো: ${data.logoUrl ? '✅ আছে' : '❌ নেই'}
`, {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '✏️ ব্র্যান্ড নাম পরিবর্তন', callback_data: 'edit_brand_name' }],
          [{ text: '🖼️ লোগো URL পরিবর্তন', callback_data: 'edit_brand_logo' }]
        ]
      }
    });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  📞  কন্টাক্ট
// ══════════════════════════════════════

async function showContactSettings(chatId) {
  try {
    const snapshot = await db.ref('meta/contact').once('value');
    const data = snapshot.val() || {};

    bot.sendMessage(chatId, `
📞 *কন্টাক্ট সেটিংস*
━━━━━━━━━━━━━━━━━━━━

📛 ব্র্যান্ড নাম: *${data.brandName || 'N/A'}*
👤 অপারেটর: *${data.operator || 'N/A'}*
📧 ইমেইল: *${data.email || 'N/A'}*
📱 ফোন: *${data.phone || 'N/A'}*
▶️ YouTube: *${data.youtube || 'N/A'}*
✈️ Telegram: *${data.telegram || 'N/A'}*
`, {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '✏️ ফোন নম্বর', callback_data: 'edit_contact_phone' }],
          [{ text: '✏️ টেলিগ্রাম লিংক', callback_data: 'edit_contact_telegram' }],
          [{ text: '✏️ ইমেইল', callback_data: 'edit_contact_email' }],
          [{ text: '✏️ অপারেটর নাম', callback_data: 'edit_contact_operator' }]
        ]
      }
    });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  💬  সাপোর্ট চ্যাট
// ══════════════════════════════════════

async function showSupportChats(chatId) {
  try {
    const snapshot = await db.ref('chats').once('value');
    const chats = snapshot.val();

    if (!chats) return bot.sendMessage(chatId, '💬 কোনো সাপোর্ট চ্যাট নেই।');

    const list = Object.entries(chats);
    let message = `💬 *সাপোর্ট চ্যাট (${list.length}জন)*\n━━━━━━━━━━━━━━━━━━━━\n\n`;

    list.slice(0, 10).forEach(([userId, userChats], i) => {
      const messages = Object.values(userChats || {});
      const lastMsg = messages[messages.length - 1];
      message += `*${i + 1}. UID: \`${userId.slice(0, 10)}...\`*\n`;
      message += `   💬 ${(lastMsg?.text || lastMsg?.message || 'N/A').slice(0, 40)}\n\n`;
    });

    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
}

// ══════════════════════════════════════
//  🔄  State Manager
// ══════════════════════════════════════

const userStates = {};
const setState = (id, state, data = {}) => { userStates[id] = { state, data }; };
const getState = (id) => userStates[id] || { state: null, data: {} };
const clearState = (id) => { delete userStates[id]; };

// ══════════════════════════════════════
//  📩  Callback Query Handler
// ══════════════════════════════════════

bot.on('callback_query', async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;
  if (!isAdmin(chatId)) return;
  bot.answerCallbackQuery(query.id);

  try {
    // ── অর্ডার ──
    if (data.startsWith('order_confirm_')) {
      const id = data.replace('order_confirm_', '');
      await db.ref(`orders/${id}`).update({ status: 'confirmed' });
      bot.sendMessage(chatId, `✅ অর্ডার কনফার্ম হয়েছে!`);
    }
    else if (data.startsWith('order_cancel_')) {
      const id = data.replace('order_cancel_', '');
      await db.ref(`orders/${id}`).update({ status: 'cancelled' });
      bot.sendMessage(chatId, `❌ অর্ডার বাতিল হয়েছে!`);
    }
    else if (data.startsWith('order_detail_')) {
      const id = data.replace('order_detail_', '');
      const snap = await db.ref(`orders/${id}`).once('value');
      const o = snap.val();
      if (!o) return bot.sendMessage(chatId, '❌ পাওয়া যায়নি।');
      bot.sendMessage(chatId, `
📋 *অর্ডার বিস্তারিত*
━━━━━━━━━━━━━━━━━━━━
👤 নাম: *${o.userName || o.userInput?.name || 'N/A'}*
📱 ফোন: *${o.userInput?.phone || 'N/A'}*
💰 পরিমাণ: *৳${o.totalAmount || o.amount || 0}*
💳 পেমেন্ট: *${o.paymentMethod || 'N/A'}*
🔑 TXN: \`${o.userInput?.utrId || 'N/A'}\`
📊 স্ট্যাটাস: *${o.status || 'pending'}*
🕒 সময়: ${new Date(o.timestamp || o.createdAt || Date.now()).toLocaleString('bn-BD')}
`, { parse_mode: 'Markdown' });
    }

    // ── ইউজার ──
    else if (data.startsWith('ban_user_')) {
      const id = data.replace('ban_user_', '');
      await db.ref(`users/${id}`).update({ banned: true });
      bot.sendMessage(chatId, `🚫 ইউজার ব্যান করা হয়েছে!`);
    }
    else if (data.startsWith('unban_user_')) {
      const id = data.replace('unban_user_', '');
      await db.ref(`users/${id}`).update({ banned: false });
      bot.sendMessage(chatId, `✅ ইউজার আনব্যান হয়েছে!`);
    }
    else if (data.startsWith('user_detail_')) {
      const id = data.replace('user_detail_', '');
      const snap = await db.ref(`users/${id}`).once('value');
      const u = snap.val();
      if (!u) return bot.sendMessage(chatId, '❌ পাওয়া যায়নি।');
      bot.sendMessage(chatId, `
👤 *ইউজার বিস্তারিত*
━━━━━━━━━━━━━━━━━━━━
📛 নাম: *${u.name || u.displayName || 'N/A'}*
📧 ইমেইল: *${u.email || 'N/A'}*
🚫 ব্যান: *${u.banned ? 'হ্যাঁ' : 'না'}*
`, { parse_mode: 'Markdown' });
    }

    // ── প্রোডাক্ট ──
    else if (data.startsWith('delete_product_')) {
      const id = data.replace('delete_product_', '');
      await db.ref(`products/${id}`).remove();
      bot.sendMessage(chatId, `🗑️ প্রোডাক্ট মুছে ফেলা হয়েছে!`);
    }
    else if (data === 'add_product') {
      setState(chatId, 'awaiting_product_title');
      bot.sendMessage(chatId, '📦 নতুন প্রোডাক্টের *নাম* লিখুন:', { parse_mode: 'Markdown' });
    }

    // ── কুপন ──
    else if (data.startsWith('toggle_coupon_')) {
      const id = data.replace('toggle_coupon_', '');
      const snap = await db.ref(`coupons/${id}`).once('value');
      const current = snap.val()?.active !== false;
      await db.ref(`coupons/${id}`).update({ active: !current });
      bot.sendMessage(chatId, `🎟️ কুপন ${!current ? '✅ চালু' : '❌ বন্ধ'} হয়েছে!`);
    }
    else if (data.startsWith('delete_coupon_')) {
      const id = data.replace('delete_coupon_', '');
      await db.ref(`coupons/${id}`).remove();
      bot.sendMessage(chatId, `🗑️ কুপন মুছে ফেলা হয়েছে!`);
    }
    else if (data === 'add_coupon') {
      setState(chatId, 'awaiting_coupon_code');
      bot.sendMessage(chatId, '🎟️ নতুন কুপন *কোড* লিখুন (যেমন: SAVE50):', { parse_mode: 'Markdown' });
    }

    // ── পেমেন্ট ──
    else if (data === 'edit_bkash') {
      setState(chatId, 'awaiting_bkash_number');
      bot.sendMessage(chatId, '💳 নতুন *বিকাশ* নম্বর লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_nagad') {
      setState(chatId, 'awaiting_nagad_number');
      bot.sendMessage(chatId, '💳 নতুন *নগদ* নম্বর লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_rocket') {
      setState(chatId, 'awaiting_rocket_number');
      bot.sendMessage(chatId, '💳 নতুন *রকেট* নম্বর লিখুন:', { parse_mode: 'Markdown' });
    }

    // ── ব্র্যান্ড ──
    else if (data === 'edit_brand_name') {
      setState(chatId, 'awaiting_brand_name');
      bot.sendMessage(chatId, '🏷️ নতুন *ব্র্যান্ড নাম* লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_brand_logo') {
      setState(chatId, 'awaiting_brand_logo');
      bot.sendMessage(chatId, '🖼️ নতুন *লোগো URL* লিখুন:', { parse_mode: 'Markdown' });
    }

    // ── কন্টাক্ট ──
    else if (data === 'edit_contact_phone') {
      setState(chatId, 'awaiting_contact_phone');
      bot.sendMessage(chatId, '📱 নতুন *ফোন নম্বর* লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_contact_telegram') {
      setState(chatId, 'awaiting_contact_telegram');
      bot.sendMessage(chatId, '✈️ নতুন *টেলিগ্রাম লিংক* লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_contact_email') {
      setState(chatId, 'awaiting_contact_email');
      bot.sendMessage(chatId, '📧 নতুন *ইমেইল* লিখুন:', { parse_mode: 'Markdown' });
    }
    else if (data === 'edit_contact_operator') {
      setState(chatId, 'awaiting_contact_operator');
      bot.sendMessage(chatId, '👤 নতুন *অপারেটর নাম* লিখুন:', { parse_mode: 'Markdown' });
    }

    // ── সেটিংস ──
    else if (data === 'clear_orders') {
      await db.ref('orders').remove();
      bot.sendMessage(chatId, `🗑️ সব অর্ডার মুছে ফেলা হয়েছে!`);
    }
    else if (data === 'clear_all_confirm') {
      await Promise.all([
        db.ref('products').remove(),
        db.ref('orders').remove(),
        db.ref('coupons').remove()
      ]);
      bot.sendMessage(chatId, `⚠️ সব ডেটা মুছে ফেলা হয়েছে!`);
    }

  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
  }
});

// ══════════════════════════════════════
//  ✉️  Message Handler
// ══════════════════════════════════════

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  if (!isAdmin(chatId) || !text) return;

  // মেনু বাটন
  if (text === '📊 ড্যাশবোর্ড') return showDashboard(chatId);
  if (text === '📦 প্রোডাক্ট') return showProducts(chatId);
  if (text === '🛒 অর্ডার') return showOrders(chatId);
  if (text === '👥 ইউজার') return showUsers(chatId);
  if (text === '🎟️ কুপন') return showCoupons(chatId);
  if (text === '💳 পেমেন্ট সেটিং') return showPaymentSettings(chatId);
  if (text === '🏷️ ব্র্যান্ড সেটিং') return showBrandSettings(chatId);
  if (text === '📞 কন্টাক্ট সেটিং') return showContactSettings(chatId);
  if (text === '💬 সাপোর্ট চ্যাট') return showSupportChats(chatId);
  if (text === '⚙️ সেটিংস') {
    return bot.sendMessage(chatId, '⚙️ *সেটিংস*', {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🗑️ সব অর্ডার মুছুন', callback_data: 'clear_orders' }],
          [{ text: '⚠️ Products+Orders+Coupons মুছুন', callback_data: 'clear_all_confirm' }]
        ]
      }
    });
  }

  // State-based input
  const { state, data } = getState(chatId);
  if (!state) return;

  try {
    switch (state) {
      // পেমেন্ট
      case 'awaiting_bkash_number':
        await db.ref('meta/payment/methods/bkash').update({ number: text, enabled: true });
        await db.ref('meta/payment').update({ bkashNumber: text });
        bot.sendMessage(chatId, `✅ বিকাশ নম্বর আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      case 'awaiting_nagad_number':
        await db.ref('meta/payment/methods/nagad').update({ number: text, enabled: true });
        await db.ref('meta/payment').update({ nagadNumber: text });
        bot.sendMessage(chatId, `✅ নগদ নম্বর আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      case 'awaiting_rocket_number':
        await db.ref('meta/payment/methods/rocket').update({ number: text, enabled: true });
        await db.ref('meta/payment').update({ rocketNumber: text });
        bot.sendMessage(chatId, `✅ রকেট নম্বর আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      // ব্র্যান্ড
      case 'awaiting_brand_name':
        await db.ref('meta/brand').update({ name: text });
        bot.sendMessage(chatId, `✅ ব্র্যান্ড নাম আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      case 'awaiting_brand_logo':
        await db.ref('meta/brand').update({ logoUrl: text });
        bot.sendMessage(chatId, `✅ লোগো URL আপডেট হয়েছে!`);
        clearState(chatId); break;

      // কন্টাক্ট
      case 'awaiting_contact_phone':
        await db.ref('meta/contact').update({ phone: text });
        bot.sendMessage(chatId, `✅ ফোন নম্বর আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      case 'awaiting_contact_telegram':
        await db.ref('meta/contact').update({ telegram: text });
        bot.sendMessage(chatId, `✅ টেলিগ্রাম লিংক আপডেট হয়েছে!`);
        clearState(chatId); break;

      case 'awaiting_contact_email':
        await db.ref('meta/contact').update({ email: text });
        bot.sendMessage(chatId, `✅ ইমেইল আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      case 'awaiting_contact_operator':
        await db.ref('meta/contact').update({ operator: text });
        bot.sendMessage(chatId, `✅ অপারেটর নাম আপডেট: *${text}*`, { parse_mode: 'Markdown' });
        clearState(chatId); break;

      // নতুন প্রোডাক্ট (মাল্টি-স্টেপ)
      case 'awaiting_product_title':
        setState(chatId, 'awaiting_product_price', { title: text });
        bot.sendMessage(chatId, `📦 *${text}*\n\n💰 আসল দাম লিখুন (৳):`, { parse_mode: 'Markdown' });
        break;

      case 'awaiting_product_price':
        setState(chatId, 'awaiting_product_discount', { ...data, realPrice: text });
        bot.sendMessage(chatId, `💰 ডিসকাউন্ট দাম লিখুন (না থাকলে 0 লিখুন):`);
        break;

      case 'awaiting_product_discount':
        setState(chatId, 'awaiting_product_image', { ...data, discountPrice: text });
        bot.sendMessage(chatId, `🖼️ প্রোডাক্ট ছবির URL লিখুন (না থাকলে - লিখুন):`);
        break;

      case 'awaiting_product_image':
        setState(chatId, 'awaiting_product_description', { ...data, imageUrl: text === '-' ? '' : text });
        bot.sendMessage(chatId, `📝 প্রোডাক্টের বিবরণ লিখুন:`);
        break;

      case 'awaiting_product_description': {
        const product = {
          title: data.title,
          realPrice: parseFloat(data.realPrice) || 0,
          discountPrice: parseFloat(data.discountPrice) || 0,
          imageUrl: data.imageUrl || '',
          description: text,
          createdAt: Date.now()
        };
        await db.ref('products').push().set(product);
        bot.sendMessage(chatId, `✅ *প্রোডাক্ট যোগ হয়েছে!*\n\n📦 ${product.title}\n💰 ৳${product.discountPrice || product.realPrice}`, { parse_mode: 'Markdown' });
        clearState(chatId); break;
      }

      // নতুন কুপন (মাল্টি-স্টেপ)
      case 'awaiting_coupon_code':
        setState(chatId, 'awaiting_coupon_discount', { code: text.toUpperCase() });
        bot.sendMessage(chatId, `🎟️ কোড: *${text.toUpperCase()}*\n\nডিসকাউন্ট লিখুন:\n• শতাংশ হলে: \`20%\`\n• নির্দিষ্ট টাকা হলে: \`100৳\``, { parse_mode: 'Markdown' });
        break;

      case 'awaiting_coupon_discount': {
        const isPercent = text.includes('%');
        const value = parseFloat(text.replace(/[%৳]/g, ''));
        await db.ref('coupons').push().set({
          code: data.code,
          discountType: isPercent ? 'percentage' : 'fixed',
          discountValue: value,
          active: true,
          usedCount: 0,
          createdAt: Date.now()
        });
        bot.sendMessage(chatId, `✅ *কুপন তৈরি হয়েছে!*\n\n🎟️ কোড: \`${data.code}\`\n💰 ছাড়: ${value}${isPercent ? '%' : '৳'}`, { parse_mode: 'Markdown' });
        clearState(chatId); break;
      }
    }
  } catch (err) {
    bot.sendMessage(chatId, `❌ এরর: ${err.message}`);
    clearState(chatId);
  }
});

// ══════════════════════════════════════
//  🔔  নতুন অর্ডার নোটিফিকেশন
// ══════════════════════════════════════

global.botStartTime = Date.now();

db.ref('orders').on('child_added', (snapshot) => {
  const order = snapshot.val();
  if (!order || (order.timestamp && order.timestamp < global.botStartTime)) return;

  bot.sendMessage(ADMIN_CHAT_ID, `
🔔 *নতুন অর্ডার!*
━━━━━━━━━━━━━━━━━━━━
👤 *${order.userName || order.userInput?.name || 'অজানা'}*
💰 ৳${order.totalAmount || order.amount || 0}
💳 ${order.paymentMethod || 'N/A'}
🔑 TXN: \`${order.userInput?.utrId || 'N/A'}\`
`, {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [[
        { text: '✅ কনফার্ম', callback_data: `order_confirm_${snapshot.key}` },
        { text: '❌ বাতিল', callback_data: `order_cancel_${snapshot.key}` },
        { text: '📋 বিস্তারিত', callback_data: `order_detail_${snapshot.key}` }
      ]]
    }
  });
});

console.log('');
console.log('╔══════════════════════════════════════╗');
console.log('║   MyShop BD Admin Bot চালু হয়েছে!   ║');
console.log('╚══════════════════════════════════════╝');
console.log('');
console.log('✅ Firebase সংযুক্ত: my-shop-bd-55f77');
console.log('✅ Admin Chat ID: ' + ADMIN_CHAT_ID);
console.log('✅ নতুন অর্ডার নোটিফিকেশন চালু');
console.log('');
console.log('টেলিগ্রামে /start পাঠান 👇');
console.log('');
