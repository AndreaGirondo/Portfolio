/**
 * Bouton [data-copy-email] : copie l'adresse dans le presse-papiers
 * et affiche « Email copié ! » pendant 2 secondes.
 * Si la copie est impossible (navigateur ancien, permission refusée), ouvre le logiciel de mail.
 */
export function initCopyEmail(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
    const email = btn.dataset.copyEmail ?? '';
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    let timer: number | undefined;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        window.location.href = `mailto:${email}`;
        return;
      }

      if (!label) return;
      label.textContent = btn.dataset.copiedLabel ?? email;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (label.textContent = email), 2000);
    });
  });
}
