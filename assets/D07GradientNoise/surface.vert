#version 300 es
precision highp float;

/**
 * \file
 * \author Ginam Park
 * \date 2025 Spring
 * \par CS250 Computer Graphics II
 * \copyright DigiPen Institute of Technology
 */

layout(location = 0) in vec3 aVertexPosition;
layout(location = 2) in vec2 aVertexTextureCoordinates;

out vec2 vTextureCoordinates;

uniform mat4      uProjection;
uniform mat4      uViewMatrix;
uniform mat4      uModelMatrix;
uniform float     uTileScale;
uniform sampler2D uTexture;

void main()
{
    vTextureCoordinates = aVertexTextureCoordinates * uTileScale;
    float height        = textureLod(uTexture, vTextureCoordinates, 0.0).r;
    vec3  pos           = aVertexPosition;
    pos.z               = height;
    gl_Position         = uProjection * uViewMatrix * uModelMatrix * vec4(pos, 1.0);
}
