"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, Eye, EyeOff, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MobileShell } from "@/components/tap/mobile-shell";
import { HistoryBackButton, useGoBack } from "@/components/tap/history-back-button";
import { PageHeader } from "@/components/tap/page-header";
import { cn } from "@/lib/utils";
import {
  loginSchema,
  signupSchema,
  type LoginValues,
  type SignupValues,
} from "./schemas";

type Mode = "login" | "signup";

export function AccountView() {
  const [mode, setMode] = useState<Mode>("login");
  // Mensaje que se muestra al enviar (por ahora no hay backend).
  const [done, setDone] = useState<string | null>(null);
  const goBack = useGoBack();

  function changeMode(next: Mode) {
    setMode(next);
    setDone(null);
  }

  return (
    <MobileShell>
      <PageHeader
        title="Tu cuenta"
        subtitle="Traguix"
        back={<HistoryBackButton />}
      />

      <main className="px-margen pt-4 pb-10">
                <h1 className="text-[32px] leading-tight font-bold tracking-tight">
          {mode === "login" ? "Hola de nuevo" : "Crea tu cuenta"}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          {mode === "login"
            ? "Entra para ver tus pedidos y pedir más rápido."
            : "Guarda tus datos y pide más rápido la próxima vez."}
        </p>

        {/* Selector Iniciar sesión / Crear cuenta */}
        <div
          role="tablist"
          aria-label="Tipo de acceso"
          className="mt-6 grid grid-cols-2 gap-2"
        >
          {(
            [
              ["login", "Iniciar sesión"],
              ["signup", "Crear cuenta"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => changeMode(id)}
              className={cn(
                "h-12 rounded-xl border text-base transition-colors",
                mode === id
                  ? "border-primary text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {mode === "login" ? (
            <LoginForm
              onDone={(v) => setDone(`Iniciaste sesión como ${v.email}.`)}
            />
          ) : (
            <SignupForm
              onDone={(v) => setDone(`Cuenta creada para ${v.name}.`)}
            />
          )}
        </div>

        {done && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-2xl border border-primary bg-card p-4"
          >
            <CircleCheck className="mt-0.5 size-6 shrink-0 text-primary" />
            <div>
              <p className="text-base font-semibold">{done}</p>
              <p className="mt-0.5 text-base text-muted-foreground">
                Modo de prueba: los datos son válidos pero todavía no se
                guardan.
              </p>
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-base text-muted-foreground">
          También puedes pedir sin cuenta.{" "}
          <button
            type="button"
            onClick={goBack}
            className="font-semibold text-primary"
          >
            Seguir sin cuenta
          </button>
        </p>
      </main>
    </MobileShell>
  );
}

// ---------------------------------------------------------------------------

function LoginForm({ onDone }: { onDone: (values: LoginValues) => void }) {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  // Aquí se llamará a Supabase Auth (signInWithPassword).
  async function onSubmit(values: LoginValues) {
    onDone(values);
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <Field label="Correo electrónico" error={errors.email?.message}>
        {(id) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tu@correo.com"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...form.register("email")}
          />
        )}
      </Field>
      <Field label="Contraseña" error={errors.password?.message}>
        {(id) => (
          <PasswordInput
            id={id}
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
        )}
      </Field>
      <Button
        type="submit"
        size="xl"
        className="w-full"
        disabled={isSubmitting}
      >
        Iniciar sesión
      </Button>
    </form>
  );
}

function SignupForm({ onDone }: { onDone: (values: SignupValues) => void }) {
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });
  const { errors, isSubmitting } = form.formState;

  // Aquí se llamará a Supabase Auth (signUp).
  async function onSubmit(values: SignupValues) {
    onDone(values);
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <Field label="Nombre" error={errors.name?.message}>
        {(id) => (
          <Input
            id={id}
            autoComplete="name"
            placeholder="¿Cómo te llamas?"
            aria-invalid={!!errors.name}
            className={inputClass}
            {...form.register("name")}
          />
        )}
      </Field>
      <Field label="Correo electrónico" error={errors.email?.message}>
        {(id) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tu@correo.com"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...form.register("email")}
          />
        )}
      </Field>
      <Field label="Contraseña" error={errors.password?.message}>
        {(id) => (
          <PasswordInput
            id={id}
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
        )}
      </Field>
      <Field
        label="Confirmar contraseña"
        error={errors.confirmPassword?.message}
      >
        {(id) => (
          <PasswordInput
            id={id}
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...form.register("confirmPassword")}
          />
        )}
      </Field>
      <Button
        type="submit"
        size="xl"
        className="w-full"
        disabled={isSubmitting}
      >
        Crear cuenta
      </Button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Piezas pequeñas del formulario

const inputClass = "h-14 rounded-2xl bg-card px-4 text-base dark:bg-card";

/** Etiqueta + campo + mensaje de error. */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: (id: string) => React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-base font-medium">
        {label}
      </label>
      {children(id)}
      {error && (
        <p role="alert" className="mt-1.5 text-base text-rosa">
          {error}
        </p>
      )}
    </div>
  );
}

/** Campo de contraseña con botón para mostrarla u ocultarla. */
function PasswordInput(props: React.ComponentProps<"input">) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={cn(inputClass, "pr-12")}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted-foreground hover:text-foreground"
      >
        {visible ? <EyeOff className="size-6" /> : <Eye className="size-6" />}
      </button>
    </div>
  );
}
