import { BasePage } from '../base.page.js';

export class PlaygroundPage extends BasePage {
  async open(section) {
    await this.navigate(`/${section}`);
  }

  button(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  text(name) {
    return this.page.getByText(name, { exact: true });
  }
}
