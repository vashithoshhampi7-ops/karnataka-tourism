const SUPABASE_URL = "https://mnztxlliroyngwsemzba.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_k168P5AHcxhA--a3Pzc_Kw_4V7QAjpp";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- AUTHENTICATION ---
async function signUpUser({ email, password, fullName, role = "traveler" }) {
  // Never allow anyone to self-register as admin
  const safeRole = role === "developer" || role === "admin" ? "traveler" : role;

  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, role: safeRole } }
  });
  if (error) return { error: error.message };

  if (data.user) {
    const { error: profileError } = await sb.from("profiles").insert({
      id: data.user.id,
      full_name: fullName,
      role: safeRole
    });
    if (profileError) {
      console.warn("Profile save warning:", profileError.message);
    }
  }
  return { user: data.user, session: data.session };
}

async function loginUser(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  return { user: data.user, session: data.session };
}

async function logoutUser() {
  const { error } = await sb.auth.signOut();
  if (error) return { error: error.message };
  return { success: true };
}

async function getCurrentUser() {
  const { data: { user } } = await sb.auth.getUser();
  return user;
}

async function getUserProfile(userId) {
  const { data, error } = await sb
    .from("profiles")
    .select("full_name, role")
    .eq("id", userId)
    .single();
  if (error) return null;
  return data;
}

// --- BOOKINGS ---
async function createBooking({ spotName, guideName = null, visitDate, guests, totalPriceInr }) {
  const user = await getCurrentUser();
  if (!user) return { error: "Please log in first to make a booking." };

  const { data, error } = await sb
    .from("bookings")
    .insert({
      user_id: user.id,
      spot_name: spotName,
      guide_name: guideName,
      visit_date: visitDate,
      guests: Number(guests),
      total_price_inr: Number(totalPriceInr),
      status: "pending"
    })
    .select()
    .single();

  if (error) return { error: error.message };
  return { booking: data };
}

async function getMyBookings() {
  const { data, error } = await sb
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return { error: error.message, bookings: [] };
  return { bookings: data };
}

async function updateBookingStatus(bookingId, newStatus) {
  const { data, error } = await sb
    .from("bookings")
    .update({ status: newStatus })
    .eq("id", bookingId)
    .select()
    .single();

  if (error) return { error: error.message };
  return { booking: data };
}

async function cancelBooking(bookingId) {
  return updateBookingStatus(bookingId, "cancelled");
}

window.KarunaduBackend = {
  signUpUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  getUserProfile,
  createBooking,
  getMyBookings,
  updateBookingStatus,
  cancelBooking
};