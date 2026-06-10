#version 300 es
precision highp float;

/**
 * \file
 * \author Ginam Park
 * \date 2025 Spring
 * \par CS250 Computer Graphics II
 * \copyright DigiPen Institute of Technology
 */

in vec2 vTextureCoordinates;

layout(location = 0) out vec4 fFragmentColor;

uniform float uZ;
uniform int   uPattern;

vec3 hash33(vec3 p)
{
    p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
             dot(p, vec3(269.5, 183.3, 246.1)),
             dot(p, vec3(113.5, 271.9, 124.6)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float gradientNoise3D(vec3 p)
{
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    return mix(
        mix(mix(dot(hash33(i + vec3(0, 0, 0)), f - vec3(0, 0, 0)),
                dot(hash33(i + vec3(1, 0, 0)), f - vec3(1, 0, 0)), u.x),
            mix(dot(hash33(i + vec3(0, 1, 0)), f - vec3(0, 1, 0)),
                dot(hash33(i + vec3(1, 1, 0)), f - vec3(1, 1, 0)), u.x), u.y),
        mix(mix(dot(hash33(i + vec3(0, 0, 1)), f - vec3(0, 0, 1)),
                dot(hash33(i + vec3(1, 0, 1)), f - vec3(1, 0, 1)), u.x),
            mix(dot(hash33(i + vec3(0, 1, 1)), f - vec3(0, 1, 1)),
                dot(hash33(i + vec3(1, 1, 1)), f - vec3(1, 1, 1)), u.x), u.y),
        u.z);
}

float fractalSum(vec3 p)
{
    float value     = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 6; i++)
    {
        value += amplitude * gradientNoise3D(p * frequency);
        frequency *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

float turbulence(vec3 p)
{
    float value     = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 6; i++)
    {
        value += amplitude * abs(gradientNoise3D(p * frequency));
        frequency *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

void main()
{
    float scale = 44.0;
    vec3  p     = vec3(vTextureCoordinates * scale, uZ);
    float n     = 0.0;

    if (uPattern == 0)
    {
        n = gradientNoise3D(p) * 0.8 + 0.5;
    }
    else if (uPattern == 1)
    {
        n = fractalSum(p) * 0.5 + 0.5;
    }
    else if (uPattern == 2)
    {
        n = turbulence(p);
    }
    else if (uPattern == 3)
    {
        float t = turbulence(p);
        n       = (sin((p.x + t * 5.0) * 3.14159) + 1.0) * 0.5;
    }
    else if (uPattern == 4)
    {
        float t = gradientNoise3D(p) * 10.0;
        n       = t - floor(t);
    }

    fFragmentColor = vec4(n, 0.0, 0.0, 1.0);
}
