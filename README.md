# LAB | Mi carné de biblioteca

**M2 W5 D3 · 90 minutos · Programación en parejas**

Ana entra en la Biblioteca Alba desde un ordenador compartido, consulta su carné y cierra sesión. Después entra Leo. ¿Cómo puedes asegurarte de que Leo nunca vea los datos de Ana?

Vas a compartir una sesión entre el login, las rutas y la portada. Después escribirás cuatro tests para comprobar qué información reciben los componentes al iniciar y cerrar sesión.

## 0. Explora la app · 5 min

Haz un fork, clona tu fork y abre el proyecto con Node 22.16 o posterior y npm.

```sh
npm install
npm run dev
```

Abre la URL local de Vite. Prueba a entrar. Por ahora siempre verás el aviso de la iteración 3. Es normal. Busca los comentarios `TODO` en `src` y reparte los papeles de conductor y navegador. Intercambiadlos al terminar la iteración 2 y al empezar los tests.

| Correo | Contraseña | Socio | Carné |
| --- | --- | --- | --- |
| ana@example.com | 123456 | Ana Ruiz | AL-0248 |
| leo@example.com | 123456 | Leo Martín | AL-0716 |

Usa solo estas cuentas ficticias. El formulario, los estilos, las rutas, Axios y MSW ya están preparados. El navegador y los tests usan los mismos [handlers](src/mocks/handlers.js). No hace falta arrancar un backend ni generar el worker.

Abre [auth-service.js](src/services/auth-service.js). Sus dos funciones devuelven promesas.

| Llamada al servicio | Petición | Resultado |
| --- | --- | --- |
| `login({ email, password })` | POST /api/login | 200 con `{ accessToken, user }` o 401 si las credenciales fallan |
| `logout(accessToken)` | POST /api/logout con Bearer | 204 sin cuerpo o 401 si el token no es válido |

El servicio ya extrae los datos de Axios. En el resultado de login encontrarás `user.name`, `user.email`, `user.memberId` y `user.avatar`. ¿Qué componente necesita conocer la contraseña? ¿Cuál necesita el carné?

## 1. Comparte la sesión · 20 min

En Books el provider guardaba la sesión y la barra de navegación leía el usuario. Aquí el carné necesita esa misma información.

1. **1.1** En [auth-context.js](src/contexts/auth-context.js), sustituye el export vacío. Crea `AuthContext` con `createContext(null)` y expórtalo por defecto.
2. **1.2** En [auth-provider.jsx](src/components/auth-provider.jsx), crea y exporta por defecto `AuthProvider({ children })`. Usa dos estados que empiecen en `null`, uno para el token y otro para el usuario.
3. Importa el servicio con `import * as authService from "../services/auth-service"`. Implementa las dos acciones de la tabla inferior. Puedes usar `.then()` como en Books o `async/await`.
4. Renderiza `children` dentro de `AuthContext.Provider`. Pasa a `value` un objeto con estas cuatro propiedades.
5. **1.3** En [main.jsx](src/main.jsx), coloca un único `AuthProvider` dentro de `BrowserRouter`, envolviendo a `App`. Así seguirá montado cuando cambies de pantalla.

| Propiedad pública | Comportamiento |
| --- | --- |
| `isAuthenticated` | Calcula un booleano a partir del token en cada render. Evita un tercer estado. |
| `currentUser` | Contiene el usuario devuelto por la API o `null`. |
| `login(values)` | Llama al servicio y guarda el token y el usuario cuando resuelva. |
| `logout()` | Pasa el token al servicio, espera la respuesta y limpia ambos estados. |

**Pista.** Devuelve la promesa en las dos acciones. Si el login falla, deja que el error llegue al formulario. Mira dónde llama a `.catch()` en [AuthForm](src/components/auth-form.jsx).

**Comprueba** que sigues viendo el formulario. Si la página está en blanco, revisa dónde renderizas `children`.

## 2. Crea tu custom hook · 10 min

En [use-auth-context.js](src/hooks/use-auth-context.js) sustituye el retorno provisional por la lectura de `AuthContext` mediante `useContext`.

El hook centraliza la lectura. Si creas un estado en cada llamada, cada componente tendrá su propia sesión. Llama al hook en el nivel superior del componente, antes de cualquier condicional y fuera de los eventos.

**Comprueba** temporalmente en `Login` qué devuelve `useAuthContext()`. Deberías obtener `false` en `isAuthenticated`, `null` en `currentUser` y dos funciones. Retira la comprobación.

## 3. Conecta el login y protege la portada · 15 min

- **3.1** En [Login](src/pages/login.jsx) elimina la función provisional. Obtén `login` del hook y pásala como `onSubmit` al formulario. El formulario ya recoge las credenciales y muestra el mensaje de error.
- **3.2** En [PrivateRoute](src/components/private-route.jsx) consulta `isAuthenticated`. Si hay sesión, muestra la ruta hija con `Outlet`. Si falta, conserva la redirección a `/login`.
- **3.3** En [App](src/app.jsx) lee el mismo booleano. En la ruta de login renderiza `Navigate` hacia `/` con `replace` cuando ya haya sesión. Importa los componentes de navegación desde `react-router`.

**Comprueba** que abrir `/` te lleva al login. Prueba una contraseña incorrecta y busca el 401 en Network. Corrígela sin recargar. Deberías ver «Mi carné» y el botón de salida. Todavía faltan los datos.

## 4. Muestra el carné · 10 min

En [Home](src/pages/home.jsx) sustituye el valor provisional por los datos del hook.

```jsx
const { currentUser, logout } = useAuthContext();
```

Revisa cómo [LibraryCard](src/components/library-card.jsx) utiliza la prop `user`. Conecta el botón al cierre de sesión. ¿Por qué puedes volver al login sin llamar a `navigate()` desde el botón?

**Comprueba** que ves el carné de Ana. Cierra sesión, entra como Leo y revisa el nombre, correo, avatar y número de socio. Recarga la página. La sesión vive en memoria y volverás al login.

## 5. Prueba el contexto · 25 min

Crea **`src/components/auth-provider.test.jsx`**. Vitest, jsdom, jest-dom y MSW ya están configurados en [setupTests.js](src/setupTests.js). Cada prueba empieza con sesiones nuevas y el DOM limpio.

¿Cómo compruebas el valor del contexto si el provider no pinta texto? Abre [AuthConsumer](src/test/auth-consumer.jsx). Este componente de prueba usa tu hook y presenta por separado el estado de sesión y el usuario. Sus botones llaman a las acciones con credenciales preparadas. Así puedes probar el provider sin montar el router.

```jsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AuthProvider from "./auth-provider";
import AuthConsumer from "../test/auth-consumer";
```

Dentro de cada test monta el árbol real. También puedes extraer este montaje a una función que llames en cada caso.

```jsx
render(
  <AuthProvider>
    <AuthConsumer />
  </AuthProvider>
);
```

Agrupa cuatro casos con `describe` y escribe un `it` para cada fila. Sigue el orden preparar, actuar y comprobar.

| Caso | Acción | Qué debe ocurrir |
| --- | --- | --- |
| Estado inicial | Monta el árbol | El encabezado dice «Sin sesión», aparece «Sin usuario» y no hay alerta. |
| Login correcto | Pulsa «Entrar» | Aparece «Con sesión» y ves el nombre y correo de Ana. |
| Login incorrecto | Pulsa «Credenciales incorrectas» | La alerta dice «El correo o la contraseña son incorrectos.» y sigues sin sesión ni usuario. |
| Logout | Entra, espera a ver a Ana y pulsa «Salir» | Vuelves a «Sin sesión», aparece «Sin usuario» y desaparecen los datos de Ana. |

Ejecuta `npm test` al escribir el primer caso. Pulsa `q` para salir.

- Crea `const user = userEvent.setup()` en cada prueba con interacciones. Espera cada clic con `await user.click(...)`.
- Usa `getByRole` para un botón presente y `queryByRole` para verificar que no hay alerta.
- El clic inicia una petición. Espera el **nuevo** encabezado con `await screen.findByRole("heading", { name: "Con sesión" })` o la alerta antes de comprobar los demás datos.
- En el logout conserva un único montaje. Si vuelves a renderizar un provider nuevo, perderás la sesión que querías probar.
- Deja que MSW responda. Si sustituyes el hook o el provider por un mock, dejarás de probar tu implementación.

**Bonus.** Con los cuatro tests en verde, quita temporalmente la línea que limpia el usuario durante el logout. ¿Qué prueba falla? ¿Por qué la ruta privada sigue pareciendo correcta? Recupera la línea y comprueba el resultado.

## 6. Revisión y entrega · 5 min

```sh
npm run test:run
npm run lint
npm run build
```

- [ ] Las dos cuentas muestran carnés diferentes.
- [ ] Una contraseña incorrecta permite reintentar el login.
- [ ] Al salir se borran el usuario y el token.
- [ ] Los cuatro tests pasan también al ejecutarlos por separado.

Haz commit, sube los cambios a tu fork y entrega su URL en la plataforma.
