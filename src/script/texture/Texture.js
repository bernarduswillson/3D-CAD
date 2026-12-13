class Texture {
  constructor() {
    this._wrapS = 'REPEAT';
    this._wrapT = 'REPEAT';
    this._magFilter = 'LINEAR';
    this._minFilter = 'LINEAR';
    this._format = 'RGBA';
    this._dtype = 'UNSIGNED_BYTE';
    this._generateMipmaps = true;
    this._texture = null;
  }

  isPowerOf2(value) {
    return (value & (value - 1)) === 0;
  }

  getGLConstant(gl, constant) {
    return gl[constant];
  }

  resolveImageSource(source) {
    // Saved scenes can still reference the former texture directory.
    const legacyPath = /^(?:(?:\.\.\/)+|\.\/|\/)?test\/texture\/(.+)$/.exec(source);
    if (legacyPath) {
      return `./assets/textures/${legacyPath[1].replace(/^grass\//, 'Grass/')}`;
    }
    return source;
  }

  // JSON parser
  toJSON() {
    return {};
  }

  static fromJSON(json) {
    return new Texture();
  }
}

export default Texture;
