import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ffbcorfpeyvvicppztow.supabase.co",
  "sb_publishable_aw6UAd06f3FrYP5gA9Foag_paA2ysmr"
);

// Fichiers réels choisis dans les formulaires (les aperçus restent dans l'état React)
export function showError(msg){
  try{
    var d=document.getElementById("tl-err");
    if(!d){d=document.createElement("div");d.id="tl-err";
      d.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#7a1f1f;color:#fff;padding:14px 16px;border-radius:10px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.5)";
      d.onclick=function(){d.remove();};document.body.appendChild(d);}
    d.textContent=msg+"  (toucher pour fermer)";
  }catch(e){}
}

// Les alertes du navigateur sont souvent bloquees : on les remplace par un bandeau
try{ window.alert = function(m){ showError(String(m)); }; }catch(e){}

export const FILES = { photos: [], id: null, selfie: null };

async function upload(bucket, uid, file, name) {
  if (!file) return null;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${uid}/${name}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type });
  if (error) throw new Error("Photo : " + error.message);
  return path;
}

async function createAccount(form, role, lang) {
  const email = form.email.trim();
  const { data, error } = await supabase.auth.signUp({
    email,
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
  let session = data.session;
  let uid = data.user && data.user.id;
  if (!session) {
    // Compte deja existant (essai precedent) : on se connecte avec le meme mot de passe
    const r = await supabase.auth.signInWithPassword({ email, password: form.password });
    if (r.error) {
      throw new Error("Ce courriel est deja inscrit avec un autre mot de passe, ou la confirmation par courriel est activee dans Supabase.");
    }
    session = r.data.session;
    uid = r.data.user.id;
  }
  return uid;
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

  let r = await supabase.from("men_profiles").upsert({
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
  if (r.error) throw new Error(r.error.message + (r.error.details ? " - " + r.error.details : ""));

  r = await supabase.from("men_intimate").upsert({
    user_id: uid,
    offers: f.sexPrefs,
    trip_types: f.lookingFor,
    pref_age_min: f.ageMin,
    pref_age_max: f.ageMax,
  });
  if (r.error) throw new Error(r.error.message + (r.error.details ? " - " + r.error.details : ""));

  r = await supabase.from("men_documents").upsert({
    user_id: uid, id_type: f.idType || null, id_doc_path: idPath, selfie_path: selfiePath,
  });
  if (r.error) throw new Error(r.error.message + (r.error.details ? " - " + r.error.details : ""));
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
  const r = await supabase.from("women_profiles").upsert({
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
  if (r.error) throw new Error(r.error.message + (r.error.details ? " - " + r.error.details : ""));
  // Le forfait choisi (f.plan) sera branché sur Stripe à l'étape suivante.
  return uid;
}

