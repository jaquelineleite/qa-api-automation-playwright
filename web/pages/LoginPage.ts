import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly mensagem: Locator;
  constructor(private readonly page: Page) {
    this.mensagem = page.getByRole('status');
  }

  async abrir(): Promise<void> {
    await this.page.goto('/');
  }

  async entrar(email: string, senha: string): Promise<void> {
    await this.page.getByLabel('E-mail').fill(email);
    await this.page.getByLabel('Senha').fill(senha);
    await this.page.getByRole('button', { name: 'Entrar' }).click();
  }
}
