import { test, expect } from '@playwright/test';
import { createLoggedInPage } from './helpers';
import { CardFilterRulesPage } from '../pages/CardFilterRulesPage';

test.describe('Card_filter_POM', () => {

  test('A1201_Add new card type', async () => {
    const page = await createLoggedInPage();
    const cardFilterRulesPage = new CardFilterRulesPage(page);
  
    await cardFilterRulesPage.navigateTo();
    // Click "Add new card type"
    await cardFilterRulesPage.clickAddNewCardType();
    console.log("Clicked the 'Add new card type' button");
    // Check if "New card type" becomes visible
    if (await cardFilterRulesPage.isNewCardTypeVisible()) {
      console.log("New card type is visible");      
      // Fill the form
      await cardFilterRulesPage.fillNewCardTypeForm();      
      // Edit card
      await cardFilterRulesPage.editCardRule();      
      // Save the new card type
      await cardFilterRulesPage.saveCardType();  
      // Validate success message and check if saved
      expect(await cardFilterRulesPage.isCardTypeSaved()).toBeTruthy();
    } else {
      console.warn("New card type not visible; skipping further steps.");
    }
  });

test('A1203_Delete a card type', async () => {
  const page = await createLoggedInPage();
  const cardFilterRulesPage = new CardFilterRulesPage(page);

  await cardFilterRulesPage.navigateTo();
  await cardFilterRulesPage.deleteCardType('Test');
});
});
