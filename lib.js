import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ffbcorfpeyvvicppztow.supabase.co",
  "sb_publishable_aw6UAd06f3FrYP5gA9Foag_paA2ysmr"
);

// Fichiers réels choisis dans les formulaires (les aperçus restent dans l'état React)
export const FILES = { photos: [], id: null, selfie: null };

async function upload(bucket, uid, file, name) {
  if (!file) return null;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${uid}/${name}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type });
  if (error) throw error;
  return path;
}

async function createAccount(form, role, lang) {
  const { data, error } = await supabase.auth.signUp({
    email: form.email.trim(),
    password: form.password,
    options: {
      data: {
        role,
        first_name: form.prenom,
        last_name: form.nom,
        age: Number(form.age),
        phone: form.phone || null,
        country: form.pays || null,
        city: form.ville || null,
        lang,
      },
    },
  });
  if (error) throw error;
  if (!data.session) {
    throw new Error(
      "Compte créé, mais la confirmation par courriel est activée. Désactive « Confirm email » dans Supabase > Authentication > Sign In / Providers > Email, ou confirme ton courriel puis reconnecte-toi."
    );
  }
  return data.user.id;
}

export async function signUpMan(f, lang) {
  const uid = await createAccount(f, "man", lang);
  const photos = [];
  for (let i = 0; i < FILES.photos.length; i++) {
    const p = await upload("photos", uid, FILES.photos[i], `p${i}`);
    if (p) photos.push(p);
  }
  const idPath = await upload("id-documents", uid, FILES.id, "id");
  const selfiePath = await upload("id-documents", uid, FILES.selfie, "selfie");
  const num = (v) => (v === "" || v == null ? null : Number(v));

  let r = await supabase.from("men_profiles").insert({
    user_id: uid,
    bio: f.bio || null,
    neighborhood: f.quartier || null,
    availability: f.disponibilites,
    radius: f.rayon || null,
    has_car: f.voiture, car_desc: f.vehicule || null,
    has_moto: f.moto, moto_desc: f.motoDesc || null,
    has_apartment: f.appartement, apartment_desc: f.apptDesc || null,
    has_pool: f.piscine, pool_desc: f.piscineDesc || null,
    has_hotel: f.hotel_avec, hotel_name: f.hotelNom || null,
    has_holiday_home: f.maison_vacances, holiday_home_desc: f.maisonDesc || null,
    vibes: f.preferences,
    languages: f.langues,
    instagram: f.instagram || null, facebook: f.facebook || null,
    tiktok: f.tiktok || null, website: f.website || null,
    currency: f.devises || "EUR",
    price_week: num(f.prixSemaine), price_weekend: num(f.prixWeekend), price_night: num(f.prixNuit),
    included: f.inclus,
    payment_note: f.notePayment || null,
    photos,
  });
  if (r.error) throw r.error;

  r = await supabase.from("men_intimate").insert({
    user_id: uid,
    offers: f.sexPrefs,
    trip_types: f.lookingFor,
    pref_age_min: f.ageMin,
    pref_age_max: f.ageMax,
  });
  if (r.error) throw r.error;

  r = await supabase.from("men_documents").insert({
    user_id: uid, id_type: f.idType || null, id_doc_path: idPath, selfie_path: selfiePath,
  });
  if (r.error) throw r.error;
  return uid;
}

export async function signUpWoman(f, lang) {
  const uid = await createAccount(f, "woman", lang);
  const photos = [];
  for (let i = 0; i < FILES.photos.length; i++) {
    const p = await upload("photos", uid, FILES.photos[i], `p${i}`);
    if (p) photos.push(p);
  }
  const must = Object.entries(f.assets).filter(([, v]) => v).map(([k]) => k);
  const r = await supabase.from("women_profiles").insert({
    user_id: uid,
    looking_for: f.lookingFor,
    must_have: must,
    man_age_min: f.ageManMin,
    man_age_max: f.ageManMax,
    destinations: f.destinations,
    languages: f.langues,
    intimate_prefs: f.sexPrefs,
    budget: f.budget || null,
    photos,
  });
  if (r.error) throw r.error;
  // Le forfait choisi (f.plan) sera branché sur Stripe à l'étape suivante.
  return uid;
}

