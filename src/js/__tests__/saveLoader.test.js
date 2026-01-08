import GameSavingLoader from '../saveLoader';

test('should return correct object', () => {
  return GameSavingLoader.load().then((saving) => {
    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    expect(saving.userInfo.name).toBe('Hitman');
  });
});
