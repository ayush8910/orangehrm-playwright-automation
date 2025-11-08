export class BuzzPage {
  constructor(page) {
    this.page = page;
    this.postInput = page.locator('textarea[placeholder="Share something..."]');
    this.postBtn = page.locator('button:has-text("Share")');
  }

  async createPost(text) {
    await this.postInput.fill(text);
    await this.postBtn.click();
  }
}
