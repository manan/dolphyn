/* eslint-disable max-len */

export const codeForValidPython = (code) => {
  const result = `import ast
def _is_valid_python(code):
  try:
    ast.parse(code)
    print({ 'valid': 1, 'error': '' })
  except SyntaxError as e:
    print({ 'valid': 0, 'error': str(e) })

_is_valid_python("""${code}""")`;
  return result;
};

// one liner for figuring out the versions of currently imported modules
// print('\n'.join(f'{m.__name__}=={m.__version__}' for m in globals().values() if getattr(m, '__version__', None)))

export const codeForLibVersions = () => {
  const code = `import pkg_resources
import types
def _get_imports():
  for name, val in globals().items():
    if isinstance(val, types.ModuleType):
      # Split ensures you get root package, 
      # not just imported function
      name = val.__name__.split(".")[0]

    elif isinstance(val, type):
      name = val.__module__.split(".")[0]

    # Some packages are weird and have different
    # imported names vs. system/pip names. Unfortunately,
    # there is no systematic way to get pip names from
    # a package's imported name. You'll have to add
    # exceptions to this list manually!
    poorly_named_packages = {
      'PIL': 'Pillow',
      'sklearn': 'scikit-learn'
    }
    if name in poorly_named_packages.keys():
      name = poorly_named_packages[name]

    yield name

try:
  imports = list(set(_get_imports()))

  # The only way I found to get the version of the root package
  # from only the name of the package is to cross-check the names 
  # of installed packages vs. imported packages
  _requirements = []
  for m in pkg_resources.working_set:
    if m.project_name in imports and m.project_name!="pip":
      _requirements.append(f'{m.project_name}=={m.version}')
  print({ 'requirements': '\\n'.join(_requirements) })
except Exception as e:
  print({ 'requirements': '', 'error': str(e) })`;
  return code;
};

export const codeForArrayValues = (arrayVariable) => {
  const code = `
try:
  print({ "result": ",".join([ str(y) for y in list(filter(lambda v: v==v, ${arrayVariable})) if y is not None]) })
except Exception as e:
  print({ "result": "", "error": str(e) })`;
  return code;
};
