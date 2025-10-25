
import { expect } from '@playwright/test';

export class LeaveAdjustmentPage {
  constructor(page) {
    this.page = page;
    this.leave=page.getByText('Leave Management');
    this.LeaveAdjustment=page.getByText('Leave Adjustment');
    this.addnew=page.getByRole('button', { name: 'Add New' });



    //  Dropdown locators
    this.financialYearDropdown = page.getByRole('combobox', { name: 'Financial Year' });
    this.typeDropdown = page.getByRole('combobox', { name: 'Type' });
    this.nameDropdown = page.getByRole('combobox', { name: 'Name' });
    this.leaveTypeDropdown = page.getByRole('combobox', { name: 'Leave Type' });

    // Input fields
    this.leaveBalanceInput = page.getByRole('textbox', { name: 'Leave Balance' });

    // Buttons
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.clearButton = page.getByRole('button', { name: 'Clear' });
  }
  async navigate() {
    await this.leave.click();
    await this.page.waitForTimeout(3000);
    await this.LeaveAdjustment.click();
    await this.page.waitForTimeout(3000);
    await this.addnew.click();
  }

 // Method: Fill Add Leave Balance Form
  async addLeaveBalance(financialYear, type, name, leaveType, balance) {
    await this.financialYearDropdown.selectOption({ label: financialYear });
    await this.typeDropdown.selectOption({ label: type });
    await this.nameDropdown.selectOption({ label: name });
    await this.leaveTypeDropdown.selectOption({ label: leaveType });
    await this.leaveBalanceInput.fill(balance.toString(5));
    await this.submitButton.click();
  }
// async addleavebalance(financialYear){
//     await page . click(dropdownselector);
//     await selectDropdownValue(page, 'input[placeholder="Select Year"]', '2025 - 2026 (active)');
// }

  // Method: Clear the form
  async clearForm() {
    await this.clearButton.click();
  }

  // Method: Verify success message (if applicable)
  async verifySuccessMessage() {
    const successToast = this.page.getByText(/Leave balance added successfully/i);
    await expect(successToast).toBeVisible();
  }
}
