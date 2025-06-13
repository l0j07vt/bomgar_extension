const manifest = require('../manifest.json');

describe('manifest.json', () => {
  test('has required fields', () => {
    expect(manifest).toHaveProperty('manifest_version', 3);
    expect(manifest).toHaveProperty('name');
    expect(manifest).toHaveProperty('version');
    expect(manifest).toHaveProperty('description');
  });

  test('action has default_popup and default_icon', () => {
    expect(manifest).toHaveProperty('action');
    expect(manifest.action).toHaveProperty('default_popup');
    expect(manifest.action).toHaveProperty('default_icon');
  });

  test('permissions include tabs', () => {
    expect(manifest).toHaveProperty('permissions');
    expect(manifest.permissions).toContain('tabs');
  });

  test('host permissions are present', () => {
    expect(manifest).toHaveProperty('host_permissions');
    expect(Array.isArray(manifest['host_permissions'])).toBe(true);
  });
});