# Frontend-Backend Kapcsolat Útmutató

## 🔗 Összekötés Sikeres!

Az Angular frontend és a Laravel backend most már össze van kötve és kommunikálnak egymással.

---

## 📋 Elvégzett Módosítások

### 1. **Angular Frontend (kulkat-frontend/)**

#### ✅ HTTP Client Beállítás
**Fájl:** `src/app/app.config.ts`
- `provideHttpClient()` hozzáadva
- `authInterceptor` konfiguráció

#### ✅ Auth Interceptor
**Fájl:** `src/app/auth/auth-interceptor.ts`
- Automatikusan hozzáadja a Bearer tokent minden API híváshoz
- Token localStorage-ból: `localStorage.getItem('auth_token')`

#### ✅ Environment Konfiguráció
**Fájlok:** 
- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api'
};
```

#### ✅ Frissített Service-ek

**AuthService** (`src/app/auth/auth.ts`):
```typescript
- login() - Token mentése localStorage-be
- logout() - Token törlése
- isAuthenticated() - Token ellenőrzése
- getToken() - Token lekérése
- getUser() - Bejelentkezett user adatok
```

**CreaturesService** (`src/app/creatures/creatures.ts`):
```typescript
- getAll() - GET /api/creatures
- get(id) - GET /api/creatures/{id}
- create(data) - POST /api/creatures
- update(id, data) - PUT /api/creatures/{id}
- delete(id) - DELETE /api/creatures/{id}
- getGallery(id) - GET /api/creatures/{id}/gallery
- uploadImage(id, file) - POST /api/creatures/{id}/gallery
- attachAbility(creatureId, abilityId) - POST /api/creatures/{id}/abilities
- detachAbility(creatureId, abilityId) - DELETE /api/creatures/{id}/abilities/{abilityId}
```

**ContactService** (`src/app/contact/contact.ts`):
```typescript
- sendMessage(data) - POST /api/contact
```

---

### 2. **Laravel Backend (kulonlegesLenyekKatasztere/)**

#### ✅ CORS Konfiguráció
**Fájl:** `config/cors.php`
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_methods' => ['*'],
'allowed_origins' => ['*'], // Fejlesztéshez, élesben módosítsd!
'allowed_headers' => ['*'],
```

⚠️ **FONTOS:** Éles környezetben módosítsd az `allowed_origins`-t:
```php
'allowed_origins' => ['https://yourdomain.com'],
```

---

## 🚀 Indítás

### 1. Backend Indítása (Laravel)

```bash
# Terminál 1 - Backend
cd C:\xampp\htdocs\kulonlegesLenyekKatasztere\kulonlegesLenyekKatasztere
php artisan serve
```

Backend elérhető: `http://localhost:8000`

### 2. Frontend Indítása (Angular)

```bash
# Terminál 2 - Frontend
cd C:\xampp\htdocs\kulonlegesLenyekKatasztere\kulkat-frontend
ng serve
```

Frontend elérhető: `http://localhost:4200`

---

## 🔐 Authentikáció Flow

### 1. **Login**

```typescript
// Frontend
this.authService.login({ 
  email: 'admin@example.com', 
  password: 'password123' 
}).subscribe({
  next: (response) => {
    // Token automatikusan mentve localStorage-be
    console.log('Login sikeres!', response);
    // Navigálás a főoldalra
    this.router.navigate(['/creatures']);
  },
  error: (error) => {
    console.error('Login hiba:', error);
  }
});
```

**Backend válasz:**
```json
{
  "message": "Login successful",
  "access_token": "1|xxxxxxxxxxxxx",
  "token_type": "Bearer",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com"
  }
}
```

### 2. **Védett API Hívás**

```typescript
// Frontend - automatikusan hozzáadja a tokent az interceptor
this.creaturesService.getAll().subscribe({
  next: (creatures) => {
    console.log('Lények:', creatures);
  },
  error: (error) => {
    if (error.status === 401) {
      // Nincs jogosultság, irány a login
      this.router.navigate(['/login']);
    }
  }
});
```

**HTTP Request:**
```
GET http://localhost:8000/api/creatures
Authorization: Bearer 1|xxxxxxxxxxxxx
```

### 3. **Logout**

```typescript
// Frontend
this.authService.logout().subscribe({
  next: () => {
    // Token automatikusan törölve
    this.router.navigate(['/login']);
  }
});
```

---

## 📡 API Végpontok Használata

### Creatures (Lények)

```typescript
// Lista lekérése
this.creaturesService.getAll().subscribe(creatures => {
  console.log(creatures);
});

// Egy lény lekérése
this.creaturesService.get(1).subscribe(creature => {
  console.log(creature);
});

// Új lény létrehozása
const newCreature = {
  name: 'Új lény',
  category_id: 1,
  description: 'Leírás',
  origin: 'Kárpátok',
  danger_level: 5,
  is_magical: true
};

this.creaturesService.create(newCreature).subscribe(response => {
  console.log('Létrehozva:', response);
});

// Lény módosítása
this.creaturesService.update(1, { name: 'Módosított név' }).subscribe(response => {
  console.log('Módosítva:', response);
});

// Lény törlése
this.creaturesService.delete(1).subscribe(() => {
  console.log('Törölve!');
});
```

### Abilities (Képességek)

```typescript
// Képesség hozzárendelése
this.creaturesService.attachAbility(1, 3).subscribe(response => {
  console.log('Képesség hozzáadva');
});

// Képesség eltávolítása
this.creaturesService.detachAbility(1, 3).subscribe(() => {
  console.log('Képesség eltávolítva');
});
```

### Gallery (Galéria)

```typescript
// Képek lekérése
this.creaturesService.getGallery(1).subscribe(images => {
  console.log('Képek:', images);
});

// Kép feltöltése
const file = event.target.files[0];
this.creaturesService.uploadImage(1, file).subscribe(response => {
  console.log('Kép feltöltve:', response);
});
```

### Contact (Kapcsolat)

```typescript
// Üzenet küldése (publikus, nincs auth szükséges)
const message = {
  name: 'Teszt Felhasználó',
  email: 'test@example.com',
  subject: 'Kérdés',
  message: 'Ez egy teszt üzenet'
};

this.contactService.sendMessage(message).subscribe(response => {
  console.log('Üzenet elküldve:', response);
});
```

---

## 🛡️ Auth Guard Használata

Az Angular route-okat védheted az authGuard-dal:

**Fájl:** `src/app/auth/auth-guard.ts`

```typescript
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
```

**Használat a route-okban:**

```typescript
// src/app/app.routes.ts
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: 'creatures', 
    component: CreaturesListComponent,
    canActivate: [authGuard] // Védett route
  },
  { 
    path: 'creatures/create', 
    component: CreateCreatureComponent,
    canActivate: [authGuard]
  },
  // ...
];
```

---

## 🐛 Hibaelhárítás

### CORS Hiba

**Hiba:** `Access-Control-Allow-Origin` header hiányzik

**Megoldás:**
1. Ellenőrizd, hogy a `config/cors.php` helyesen van beállítva
2. Töröld a Laravel cache-t: `php artisan config:clear`
3. Indítsd újra a Laravel szervert

### 401 Unauthorized

**Probléma:** Token nem érvényes vagy hiányzik

**Megoldás:**
1. Ellenőrizd, hogy a token localStorage-ben van: `localStorage.getItem('auth_token')`
2. Próbálj meg újra bejelentkezni
3. Ellenőrizd az interceptor működését a Developer Tools Network tab-ban

### 422 Validation Error

**Probléma:** Validációs hiba a backend-en

**Megoldás:**
Ellenőrizd a backend választ:
```typescript
error.error.errors // Validation hibák objektuma
```

### Token Lejárat

**Probléma:** Token lejárt

**Megoldás:**
Implementálj egy refresh token mechanizmust vagy irányítsd át a usert a login oldalra:

```typescript
// Az interceptorban vagy error handlerben
if (error.status === 401) {
  localStorage.removeItem('auth_token');
  this.router.navigate(['/login']);
}
```

---

## 📊 Tesztelés

### 1. Postman/Insomnia

**Login:**
```
POST http://localhost:8000/api/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Védett Endpoint:**
```
GET http://localhost:8000/api/creatures
Authorization: Bearer {token}
```

### 2. Browser Developer Tools

**Network Tab:**
- Ellenőrizd, hogy az `Authorization` header megjelenik-e
- Nézd meg a válaszokat és státuszkódokat

**Console:**
```javascript
// Token ellenőrzése
console.log(localStorage.getItem('auth_token'));

// User adatok
console.log(JSON.parse(localStorage.getItem('user')));
```

---

## 📁 Fájl Struktúra

```
kulkat-frontend/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── auth.ts (AuthService)
│   │   │   ├── auth-interceptor.ts (Token interceptor)
│   │   │   ├── auth-guard.ts (Route guard)
│   │   │   └── login/
│   │   ├── creatures/
│   │   │   ├── creatures.ts (CreaturesService)
│   │   │   ├── list/
│   │   │   ├── edit/
│   │   │   └── gallery/
│   │   ├── contact/
│   │   │   ├── contact.ts (ContactService)
│   │   │   └── contact/
│   │   ├── app.config.ts (HTTP & Interceptor config)
│   │   └── app.routes.ts
│   └── environments/
│       ├── environment.ts (Development)
│       └── environment.prod.ts (Production)

kulonlegesLenyekKatasztere/ (Backend)
├── config/
│   └── cors.php (CORS beállítások)
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/
│   │   └── Requests/
│   └── Models/
└── routes/
    └── api.php
```

---

## ✅ Ellenőrző Lista

- [x] HttpClient provider beállítva
- [x] Auth interceptor implementálva
- [x] Environment fájlok létrehozva
- [x] AuthService token kezelés
- [x] CreaturesService API hívások
- [x] ContactService API hívások
- [x] CORS konfiguráció backend-en
- [x] npm install lefuttatva

---

## 🎯 Következő Lépések

1. **Frontend indítása:** `ng serve`
2. **Backend indítása:** `php artisan serve`
3. **Böngésző megnyitása:** `http://localhost:4200`
4. **Login tesztelés:** admin@example.com / password123
5. **API hívások tesztelése** a komponensekben

---

## 💡 Hasznos Tippek

### localStorage-ben Token Ellenőrzése
```typescript
// Component-ben vagy service-ben
const token = localStorage.getItem('auth_token');
console.log('Token:', token);
```

### Response Típusok
```typescript
// Típusos válaszok használata
interface Creature {
  id: number;
  name: string;
  category_id: number;
  description: string;
  // ...
}

this.creaturesService.getAll().subscribe((creatures: Creature[]) => {
  // TypeScript type safety
});
```

### Error Handling
```typescript
this.creaturesService.getAll().subscribe({
  next: (data) => console.log(data),
  error: (error) => {
    if (error.status === 401) {
      // Unauthorized
    } else if (error.status === 422) {
      // Validation error
      console.log(error.error.errors);
    }
  }
});
```

---

🎉 **A frontend és backend sikeresen össze van kötve és működőképes!** 🎉
