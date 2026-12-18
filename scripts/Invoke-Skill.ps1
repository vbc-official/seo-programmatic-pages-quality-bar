<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-programmatic-pages-quality-bar.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-programmatic-pages-quality-bar'
)

$ErrorActionPreference = 'Stop'
$SkillId = '304'
$SkillSlug = 'seo-programmatic-pages-quality-bar'
$RepoUrl = 'https://github.com/vbc-official/seo-programmatic-pages-quality-bar.git'

$RequiredInputs = @(
    @{ Field = 'Programmatic Pattern & Keyword Formula'; Detail = 'Target pattern (for example, ''[Tool A] + [Tool B] integration'' or ''Salary for [Role] in [City]'') and sample SERPs.' },
    @{ Field = 'Underlying Dataset'; Detail = 'Database tables, APIs, or proprietary metrics available per entity row, including completeness rates.' },
    @{ Field = 'Minimum Viable Utility'; Detail = 'What a visitor expects to accomplish on the page (compare specs, calculate cost, view local providers, copy workflow).' },
    @{ Field = 'Technical Infrastructure'; Detail = 'CMS or framework handling dynamic routes, internal linking pagination, and sitemap generation.' }
)
$Checklist = @(
    'Programmatic SEO data schema and minimum completeness threshold specification.',
    'Annotated page template wireframe with conditional copy logic and dynamic metadata formulas.',
    'Internal linking hub-and-category hierarchy plan.',
    'Pilot rollout scorecard tracking indexation ratio, impressions, and bounce/engagement metrics.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'High-Value Programmatic SEO Pages Without Thin-Content Penalties'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
